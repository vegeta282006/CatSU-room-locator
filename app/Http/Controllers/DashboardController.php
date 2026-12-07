<?php
namespace App\Http\Controllers;
use App\Models\LeaveApplication;
use App\Models\LeaveType;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\View\View;
class DashboardController extends Controller
{
    public function index(Request $request): View
    {
        $admin = $request->user()->role === 'admin';
        $applications = LeaveApplication::query()->when(! $admin, fn ($q) => $q->where('user_id',$request->user()->id));
        $stats = [
            'total'=>(clone $applications)->count(),
            'pending'=>(clone $applications)->where('status','pending')->count(),
            'approved'=>(clone $applications)->where('status','approved')->count(),
            'rejected'=>(clone $applications)->where('status','rejected')->count(),
        ];
        return view('dashboard', [
            'stats'=>$stats, 'admin'=>$admin,
            'recent'=>(clone $applications)->with(['employee','leaveType'])->latest()->limit(6)->get(),
            'employees'=>$admin ? User::where('role','employee')->count() : null,
            'types'=>$admin ? LeaveType::count() : null,
        ]);
    }
}
