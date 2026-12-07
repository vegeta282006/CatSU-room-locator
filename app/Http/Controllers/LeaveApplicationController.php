<?php
namespace App\Http\Controllers;
use App\Models\LeaveApplication;
use App\Models\LeaveType;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Illuminate\Validation\Rule;
use Illuminate\View\View;
class LeaveApplicationController extends Controller
{
    public function index(Request $request): View
    {
        $status = $request->query('status');
        if (! in_array($status, ['pending','approved','rejected'], true)) $status = null;
        $applications = LeaveApplication::with('leaveType')
            ->where('user_id', $request->user()->id)
            ->when($status, fn ($q) => $q->where('status',$status))
            ->latest()->paginate(10)->withQueryString();
        return view('applications.index', compact('applications','status'));
    }
    public function create(): View
    {
        return view('applications.create', ['types'=>LeaveType::orderBy('name')->get()]);
    }
    public function store(Request $request): RedirectResponse
    {
        $data = $this->validatedData($request);
        $request->user()->leaveApplications()->create($data + ['status'=>'pending']);
        return redirect()->route('applications.index')->with('success','Leave application submitted successfully.');
    }
    public function show(Request $request, LeaveApplication $application): View
    {
        $this->ensureOwner($request, $application);
        return view('applications.show', ['application'=>$application->load(['employee','leaveType','reviewer'])]);
    }
    public function edit(Request $request, LeaveApplication $application): View
    {
        $this->ensureEditable($request, $application);
        return view('applications.edit', ['application'=>$application, 'types'=>LeaveType::orderBy('name')->get()]);
    }
    public function update(Request $request, LeaveApplication $application): RedirectResponse
    {
        $this->ensureEditable($request,$application);
        $application->update($this->validatedData($request));
        return redirect()->route('applications.show',$application)->with('success','Leave application updated.');
    }
    public function destroy(Request $request, LeaveApplication $application): RedirectResponse
    {
        $this->ensureEditable($request,$application);
        $application->delete();
        return redirect()->route('applications.index')->with('success','Pending application deleted.');
    }
    private function ensureOwner(Request $request, LeaveApplication $application): void
    {
        abort_unless($application->user_id === $request->user()->id, 403);
    }
    private function ensureEditable(Request $request, LeaveApplication $application): void
    {
        $this->ensureOwner($request,$application);
        abort_unless($application->status === 'pending', 403, 'Only pending applications may be edited or deleted.');
    }
    private function validatedData(Request $request): array
    {
        return $request->validate([
            'leave_type_id'=>['required','integer',Rule::exists('leave_types','id')],
            'start_date'=>['required','date','after_or_equal:today'],
            'end_date'=>['required','date','after_or_equal:start_date'],
            'reason'=>['required','string','min:10','max:2000'],
        ]);
    }
}
