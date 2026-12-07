<?php
use App\Http\Controllers\AuthController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\LeaveApplicationController;
use App\Http\Controllers\LeaveReviewController;
use App\Http\Controllers\LeaveTypeController;
use App\Http\Controllers\UserManagementController;
use Illuminate\Support\Facades\Route;

Route::view('/', 'welcome');
Route::view('/home', 'room-dashboard')->name('room-dashboard');
Route::middleware('guest')->group(function () {
    Route::get('/login',[AuthController::class,'showLogin'])->name('login');
    Route::post('/login',[AuthController::class,'login'])->middleware('throttle:8,1')->name('login.attempt');
});
Route::middleware('auth')->group(function () {
    Route::post('/logout',[AuthController::class,'logout'])->name('logout');
    Route::get('/dashboard',[DashboardController::class,'index'])->name('dashboard');
    Route::middleware('role:employee')->group(function () {
        Route::resource('applications',LeaveApplicationController::class);
    });
    Route::prefix('admin')->name('admin.')->middleware('role:admin')->group(function () {
        Route::get('reviews',[LeaveReviewController::class,'index'])->name('reviews.index');
        Route::get('reviews/{application}',[LeaveReviewController::class,'show'])->name('reviews.show');
        Route::patch('reviews/{application}',[LeaveReviewController::class,'update'])->name('reviews.update');
        Route::resource('types',LeaveTypeController::class)->except(['show']);
        Route::resource('users', UserManagementController::class)->except(['show']);
    });
});


Route::get('/campus', function () { return view('campus'); });
