<?php
namespace App\Http\Controllers;
use App\Models\LeaveApplication;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use Illuminate\View\View;
use Illuminate\Validation\ValidationException;
class LeaveReviewController extends Controller
{
    public function index(Request $request): View
    {
        $status = $request->query('status');
        if (! in_array($status, ['pending','approved','rejected'], true)) $status = null;
        $applications = LeaveApplication::with(['employee','leaveType'])
            ->when($status, fn ($q)=>$q->where('status',$status))
            ->latest()->paginate(10)->withQueryString();
        return view('admin.reviews.index', compact('applications','status'));
    }
    public function show(LeaveApplication $application): View
    {
        return view('admin.reviews.show', ['application'=>$application->load(['employee','leaveType','reviewer'])]);
    }
    public function update(Request $request, LeaveApplication $application): RedirectResponse
    {
        $data = $request->validate([
            'status'=>['required',Rule::in(['approved','rejected'])],
            'remarks'=>['nullable','string','max:1000','required_if:status,rejected'],
        ]);
        DB::transaction(function () use ($application, $request, $data) {
            $current = LeaveApplication::whereKey($application->id)->lockForUpdate()->firstOrFail();
            if ($current->status !== 'pending') {
                throw ValidationException::withMessages(['status'=>'This application has already been reviewed.']);
            }
            $current->update([
                'status'=>$data['status'], 'remarks'=>$data['remarks'] ?? null,
                'reviewed_by'=>$request->user()->id, 'reviewed_at'=>now(),
            ]);
        });
        return redirect()->route('admin.reviews.show',$application)->with('success','Application reviewed successfully.');
    }
}
