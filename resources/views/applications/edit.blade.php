@extends('layouts.app')
@section('title','Edit Application')
@section('heading','Edit Leave Application')
@section('content')<div class="row"><div class="col-lg-8"><div class="card content-card"><div class="card-header">Editing LV-{{ str_pad($application->id,4,'0',STR_PAD_LEFT) }}</div><div class="card-body"><form method="POST" action="{{ route('applications.update',$application) }}">@csrf @method('PUT')@include('applications.form')<div class="d-flex gap-2 mt-4"><button class="btn btn-primary">Save Changes</button><a class="btn btn-light border" href="{{ route('applications.show',$application) }}">Cancel</a></div></form></div></div></div></div>@endsection
