@extends('layouts.app')
@section('title', 'Manage Users')
@section('heading', 'Manage Users')
@section('action')<a href="{{ route('admin.users.create') }}" class="btn btn-primary"><i class="bi bi-person-plus me-1"></i> Add User</a>@endsection
@section('content')
<div class="card content-card"><div class="card-header fw-semibold">Employee and Administrator Accounts</div>
<div class="card-body p-0"><div class="table-responsive"><table class="table table-hover align-middle mb-0">
<thead><tr><th>Name</th><th>Email</th><th>Role</th><th class="text-end">Actions</th></tr></thead><tbody>
@forelse($users as $account)
<tr><td class="fw-semibold">{{ $account->name }}</td><td>{{ $account->email }}</td><td><span class="badge text-bg-{{ $account->role === 'admin' ? 'primary' : 'secondary' }}">{{ ucfirst($account->role) }}</span></td>
<td class="text-end"><a class="btn btn-sm btn-outline-primary" href="{{ route('admin.users.edit', $account) }}">Edit</a>
@if($account->id !== auth()->id())
<form method="POST" action="{{ route('admin.users.destroy', $account) }}" class="d-inline" onsubmit="return confirm('Delete this account? Accounts with applications cannot be deleted.')">@csrf @method('DELETE')<button type="submit" class="btn btn-sm btn-outline-danger">Delete</button></form>
@endif</td></tr>
@empty<tr><td colspan="4" class="text-center text-secondary py-4">No accounts created yet.</td></tr>@endforelse
</tbody></table></div></div><div class="card-footer">{{ $users->links('pagination::bootstrap-5') }}</div></div>
@endsection
