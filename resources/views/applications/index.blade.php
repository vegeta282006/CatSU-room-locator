@extends('layouts.app')
@section('title','My Applications')
@section('heading','My Leave Applications')
@section('action')<a href="{{ route('applications.create') }}" class="btn btn-primary"><i class="bi bi-plus-lg me-1"></i> Apply for Leave</a>@endsection
@section('content')
<div class="card content-card"><div class="card-header"><div class="d-flex flex-wrap gap-2">
@foreach([''=>'All Applications','pending'=>'Pending','approved'=>'Approved','rejected'=>'Rejected'] as $value=>$label)<a href="{{ route('applications.index',$value?['status'=>$value]:[]) }}" class="btn btn-sm {{ ($status??'')===$value?'btn-primary':'btn-outline-secondary' }}">{{ $label }}</a>@endforeach
</div></div><div class="card-body p-0"><div class="table-responsive"><table class="table table-hover align-middle mb-0"><thead><tr><th>Reference</th><th>Leave Type</th><th>Dates</th><th>Submitted</th><th>Status</th><th>Actions</th></tr></thead><tbody>
@forelse($applications as $application)<tr><td class="fw-semibold">LV-{{ str_pad($application->id,4,'0',STR_PAD_LEFT) }}</td><td>{{ $application->leaveType->name }}</td><td>{{ $application->start_date->format('M d') }} – {{ $application->end_date->format('M d, Y') }}</td><td>{{ $application->created_at->format('M d, Y') }}</td><td>@include('partials.status',['status'=>$application->status])</td><td><div class="d-flex gap-1"><a class="btn btn-sm btn-outline-primary" href="{{ route('applications.show',$application) }}">View</a>@if($application->status==='pending')<a class="btn btn-sm btn-outline-secondary" href="{{ route('applications.edit',$application) }}">Edit</a>@endif</div></td></tr>
@empty<tr><td colspan="6" class="text-center py-5 text-secondary">No leave applications found.</td></tr>@endforelse
</tbody></table></div></div>@if($applications->hasPages())<div class="card-footer">{{ $applications->links('pagination::bootstrap-5') }}</div>@endif</div>
@endsection
