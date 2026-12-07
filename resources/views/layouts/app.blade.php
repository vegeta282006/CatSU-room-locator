<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="csrf-token" content="{{ csrf_token() }}"><title>@yield('title','Dashboard') · LeaveFlow</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.13.1/font/bootstrap-icons.min.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/overlayscrollbars@2.11.0/styles/overlayscrollbars.min.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/admin-lte@4.10.0/dist/css/adminlte.min.css">
<link rel="stylesheet" href="{{ asset('css/leaveflow.css') }}">
</head><body class="layout-fixed sidebar-expand-lg bg-body-tertiary">
<div class="app-wrapper">
<nav class="app-header navbar navbar-expand bg-body shadow-sm"><div class="container-fluid">
<ul class="navbar-nav"><li class="nav-item"><a class="nav-link" data-lte-toggle="sidebar" href="#" aria-label="Toggle navigation"><i class="bi bi-list fs-5"></i></a></li></ul>
<div class="ms-3 small text-secondary d-none d-sm-block">Leave Application Management System</div>
<ul class="navbar-nav ms-auto align-items-center"><li class="nav-item me-3 d-none d-sm-block"><span class="badge text-bg-light border">{{ ucfirst(auth()->user()->role) }}</span></li>
<li class="nav-item"><form method="POST" action="{{ route('logout') }}">@csrf<button class="btn btn-sm btn-outline-secondary"><i class="bi bi-box-arrow-right me-1"></i> Logout</button></form></li></ul>
</div></nav>
<aside class="app-sidebar bg-dark shadow" data-bs-theme="dark"><div class="sidebar-brand">
<a href="{{ route('dashboard') }}" class="brand-link"><span class="brand-mark"><i class="bi bi-calendar2-check-fill"></i></span><span class="brand-text fw-semibold">LeaveFlow</span></a></div>
<div class="sidebar-wrapper"><nav class="mt-3"><ul class="nav sidebar-menu flex-column" data-lte-toggle="treeview" role="navigation" aria-label="Main navigation">
<li class="nav-header">WORKSPACE</li>
<li class="nav-item"><a href="{{ route('dashboard') }}" class="nav-link {{ request()->routeIs('dashboard')?'active':'' }}"><i class="nav-icon bi bi-grid-1x2"></i><p>Dashboard</p></a></li>
@if(auth()->user()->role === 'employee')
<li class="nav-item"><a href="{{ route('applications.index') }}" class="nav-link {{ request()->routeIs('applications.index','applications.show','applications.edit')?'active':'' }}"><i class="nav-icon bi bi-journal-text"></i><p>My Applications</p></a></li>
<li class="nav-item"><a href="{{ route('applications.create') }}" class="nav-link {{ request()->routeIs('applications.create')?'active':'' }}"><i class="nav-icon bi bi-plus-square"></i><p>Apply for Leave</p></a></li>
@else
<li class="nav-item"><a href="{{ route('admin.reviews.index') }}" class="nav-link {{ request()->routeIs('admin.reviews.*')?'active':'' }}"><i class="nav-icon bi bi-clipboard-check"></i><p>Review Applications</p></a></li>
<li class="nav-item"><a href="{{ route('admin.users.index') }}" class="nav-link {{ request()->routeIs('admin.users.*')?'active':'' }}"><i class="nav-icon bi bi-people"></i><p>Manage Users</p></a></li>
<li class="nav-item"><a href="{{ route('admin.types.index') }}" class="nav-link {{ request()->routeIs('admin.types.*')?'active':'' }}"><i class="nav-icon bi bi-tags"></i><p>Manage Leave Types</p></a></li>
@endif
<li class="nav-header">ACCOUNT</li><li class="nav-item"><div class="nav-link text-white-50"><i class="nav-icon bi bi-person-circle"></i><p class="small">{{ auth()->user()->name }}</p></div></li>
</ul></nav></div></aside>
<main class="app-main"><div class="app-content-header"><div class="container-fluid"><div class="d-flex flex-wrap justify-content-between align-items-center gap-2">
<div><div class="eyebrow">LEAVE MANAGEMENT</div><h1 class="h4 mb-0 fw-bold">@yield('heading','Dashboard')</h1></div><div>@yield('action')</div>
</div></div></div>
<div class="app-content"><div class="container-fluid pb-4">
@if(session('success'))<div class="alert alert-success alert-dismissible fade show" role="alert"><i class="bi bi-check-circle me-2"></i>{{ session('success') }}<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button></div>@endif
@if(session('error'))<div class="alert alert-danger alert-dismissible fade show" role="alert">{{ session('error') }}<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button></div>@endif
@if($errors->any())<div class="alert alert-danger" role="alert"><strong>Please correct the highlighted fields.</strong><ul class="mb-0 mt-2">@foreach($errors->all() as $error)<li>{{ $error }}</li>@endforeach</ul></div>@endif
@yield('content')</div></div></main>
<footer class="app-footer small text-secondary"><div class="float-end d-none d-sm-inline">Laravel 13 · Student Project Edition</div><strong>LeaveFlow</strong> — Employee Leave Workflow</footer>
</div>
<script src="https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.8/dist/umd/popper.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/overlayscrollbars@2.11.0/browser/overlayscrollbars.browser.es6.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/admin-lte@4.10.0/dist/js/adminlte.min.js"></script>
</body></html>
