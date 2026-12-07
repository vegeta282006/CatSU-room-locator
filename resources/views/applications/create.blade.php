@extends('layouts.app')
@section('title','New Leave Application')
@section('heading','Apply for Leave')
@section('content')<div class="row"><div class="col-lg-8"><div class="card content-card"><div class="card-header"><h3 class="card-title fw-semibold">Application Details</h3></div><div class="card-body"><form method="POST" action="{{ route('applications.store') }}">  
    @csrf
    @include('applications.form')<div class="d-flex gap-2 mt-4"><button class="btn btn-primary" type="submit"><i class="bi bi-send me-1"></i> Submit Application</button><a href="{{ route('applications.index') }}" class="btn btn-light border">Cancel</a></div></form></div></div></div><div class="col-lg-4"><div class="info-panel"><i class="bi bi-info-circle me-1"></i><strong>Application Guidelines</strong><p class="mb-0 mt-2 small">Your request starts as Pending. You may edit or delete it until an administrator reviews it. Past start dates are not accepted.</p></div></div></div>@endsection
