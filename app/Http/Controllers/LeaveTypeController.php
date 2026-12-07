<?php
namespace App\Http\Controllers;
use App\Models\LeaveType;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Illuminate\Validation\Rule;
use Illuminate\View\View;
class LeaveTypeController extends Controller
{
    public function index(): View { return view('admin.types.index', ['types'=>LeaveType::withCount('applications')->orderBy('name')->get()]); }
    public function create(): View { return view('admin.types.form', ['type'=>new LeaveType(), 'editing'=>false]); }
    public function store(Request $request): RedirectResponse
    {
        LeaveType::create($this->validatedData($request));
        return redirect()->route('admin.types.index')->with('success','Leave type created.');
    }
    public function edit(LeaveType $type): View { return view('admin.types.form', compact('type') + ['editing'=>true]); }
    public function update(Request $request, LeaveType $type): RedirectResponse
    {
        $type->update($this->validatedData($request,$type));
        return redirect()->route('admin.types.index')->with('success','Leave type updated.');
    }
    public function destroy(LeaveType $type): RedirectResponse
    {
        if ($type->applications()->exists()) return back()->with('error','Cannot delete a leave type used by existing applications.');
        $type->delete();
        return back()->with('success','Leave type deleted.');
    }
    private function validatedData(Request $request, ?LeaveType $type = null): array
    {
        return $request->validate([
            'name'=>['required','string','max:100',Rule::unique('leave_types','name')->ignore($type?->id)],
            'description'=>['nullable','string','max:500'],
        ]);
    }
}
