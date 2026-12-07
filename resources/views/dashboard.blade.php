@extends('layouts.app')
@section('title','Dashboard')
@section('heading',$admin?'Administrator Overview':'My Leave Overview')
@section('action')@if(!$admin)<a href="{{ route('applications.create') }}" class="btn btn-primary"><i class="bi bi-plus-lg me-1"></i> New Application</a>@else<a href="{{ route('admin.reviews.index',['status'=>'pending']) }}" class="btn btn-primary"><i class="bi bi-clipboard-check me-1"></i> Review Pending</a>@endif @endsection
@section('content')
<div class="welcome-banner mb-4"><div><div class="small text-white-50 mb-2">{{ now()->format('l, F j, Y') }}</div><h2 class="h4 fw-bold mb-2">Welcome, {{ auth()->user()->name }}!</h2><p class="mb-0 opacity-75">{{ $admin?'Monitor and process employee leave applications efficiently.':'View your leave history and follow every request from submission to decision.' }}</p></div><div class="welcome-icon"><i class="bi bi-calendar2-check"></i></div></div>
<div class="row g-3 mb-4">
@foreach([['Total Applications',$stats['total'],'primary','bi-files'],['Pending Review',$stats['pending'],'warning','bi-hourglass-split'],['Approved',$stats['approved'],'success','bi-check-circle'],['Rejected',$stats['rejected'],'danger','bi-x-circle']] as [$label,$count,$tone,$icon])
<div class="col-sm-6 col-xl-3"><div class="stat-card"><div><div class="text-secondary small mb-2">{{ $label }}</div><div class="stat-number">{{ $count }}</div></div><div class="stat-icon icon-{{ $tone }}"><i class="bi {{ $icon }}"></i></div></div></div>
@endforeach
</div>
@if($admin)<div class="row g-3 mb-4"><div class="col-md-6"><div class="small-detail"><i class="bi bi-people"></i> <b>{{ $employees }}</b> Registered Employees</div></div><div class="col-md-6"><div class="small-detail"><i class="bi bi-tags"></i> <b>{{ $types }}</b> Available Leave Types</div></div></div>@endif
<div class="card content-card"><div class="card-header d-flex align-items-center justify-content-between"><h3 class="card-title fw-semibold">Recent Applications</h3><a class="small fw-semibold" href="{{ $admin?route('admin.reviews.index'):route('applications.index') }}">View all <i class="bi bi-arrow-right"></i></a></div>
<div class="card-body p-0"><div class="table-responsive"><table class="table table-hover align-middle mb-0"><thead><tr><th>Reference</th>@if($admin)<th>Employee</th>@endif<th>Leave Type</th><th>Period</th><th>Status</th><th></th></tr></thead><tbody>
@forelse($recent as $application)<tr><td class="fw-semibold">LV-{{ str_pad($application->id,4,'0',STR_PAD_LEFT) }}</td>@if($admin)<td>{{ $application->employee->name }}</td>@endif<td>{{ $application->leaveType->name }}</td><td>{{ $application->start_date->format('M d') }} – {{ $application->end_date->format('M d, Y') }}</td><td>@include('partials.status',['status'=>$application->status])</td><td class="text-end"><a class="btn btn-sm btn-outline-primary" href="{{ $admin?route('admin.reviews.show',$application):route('applications.show',$application) }}">View</a></td></tr>
@empty<tr><td colspan="6" class="text-center text-secondary py-5">No applications available yet.</td></tr>@endforelse
</tbody></table></div></div></div>
@endsection
