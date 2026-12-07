@extends('layouts.app')
@section('title',$editing?'Edit Leave Type':'Add Leave Type')
@section('heading',$editing?'Edit Leave Type':'Add Leave Type')
@section('content')<div class="row"><div class="col-lg-8"><div class="card content-card"><div class="card-header fw-semibold">Leave Type Details</div><div class="card-body"><form method="POST" action="{{ $editing?route('admin.types.update',$type):route('admin.types.store') }}">@csrf @if($editing)@method('PUT')@endif
<div class="mb-3"><label for="name" class="form-label">Name <span class="text-danger">*</span></label><input id="name" name="name" class="form-control @error('name') is-invalid @enderror" maxlength="100" required value="{{ old('name',$type->name) }}">@error('name')<div class="invalid-feedback">{{ $message }}</div>@enderror</div>
<div class="mb-4"><label for="description" class="form-label">Description</label><textarea name="description" id="description" rows="4" maxlength="500" class="form-control @error('description') is-invalid @enderror">{{ old('description',$type->description) }}</textarea>@error('description')<div class="invalid-feedback">{{ $message }}</div>@enderror</div>
<button class="btn btn-primary" type="submit">{{ $editing?'Save Changes':'Create Leave Type' }}</button><a href="{{ route('admin.types.index') }}" class="btn btn-light border">Cancel</a></form></div></div></div></div>@endsection
