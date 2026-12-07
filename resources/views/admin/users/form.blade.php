@extends('layouts.app')
@section('title', $editing ? 'Edit User' : 'Add User')
@section('heading', $editing ? 'Edit User Account' : 'Create User Account')
@section('content')
<div class="row"><div class="col-lg-8"><div class="card content-card"><div class="card-header fw-semibold">Account Details</div><div class="card-body">
<form action="{{ $editing ? route('admin.users.update', $account) : route('admin.users.store') }}" method="POST">@csrf @if($editing)@method('PUT')@endif
<div class="mb-3"><label for="name" class="form-label">Full name *</label><input id="name" name="name" value="{{ old('name', $account->name) }}" required maxlength="255" class="form-control @error('name') is-invalid @enderror">@error('name')<div class="invalid-feedback">{{ $message }}</div>@enderror</div>
<div class="mb-3"><label for="email" class="form-label">Email address *</label><input id="email" name="email" type="email" value="{{ old('email', $account->email) }}" required maxlength="255" class="form-control @error('email') is-invalid @enderror">@error('email')<div class="invalid-feedback">{{ $message }}</div>@enderror</div>
<div class="mb-3"><label for="role" class="form-label">Role *</label><select id="role" name="role" class="form-select @error('role') is-invalid @enderror">@foreach(['employee' => 'Employee', 'admin' => 'Administrator'] as $role => $label)<option value="{{ $role }}" @selected(old('role', $account->role ?: 'employee') === $role)>{{ $label }}</option>@endforeach</select>@error('role')<div class="invalid-feedback">{{ $message }}</div>@enderror</div>
<div class="mb-3"><label for="password" class="form-label">Password {{ $editing ? '(leave blank to keep existing)' : '*' }}</label><input id="password" name="password" type="password" minlength="8" {{ $editing ? '' : 'required' }} autocomplete="new-password" class="form-control @error('password') is-invalid @enderror">@error('password')<div class="invalid-feedback">{{ $message }}</div>@enderror</div>
<div class="mb-4"><label for="password_confirmation" class="form-label">Confirm password</label><input id="password_confirmation" name="password_confirmation" type="password" minlength="8" {{ $editing ? '' : 'required' }} autocomplete="new-password" class="form-control"></div>
<button type="submit" class="btn btn-primary">{{ $editing ? 'Save Changes' : 'Create User' }}</button><a class="btn btn-light border" href="{{ route('admin.users.index') }}">Cancel</a>
</form></div></div></div></div>
@endsection
