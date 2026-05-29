<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\Auth\TenantRegisterController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// =========================================================================
// 1. LANDLORD CENTRAL HUB ROUTES (Accessible ONLY on http://localhost:8000)
// =========================================================================
Route::domain('localhost')->group(function () {

    // The SaaS enterprise signup engine (Creating new clinic instances)
    Route::get('/register-company', [TenantRegisterController::class, 'create'])->name('tenant.register');
    Route::post('/register-company', [TenantRegisterController::class, 'store']);
});


// =========================================================================
// 2. TENANT ISOLATED ROUTES (Accessible ONLY via clinic subdomains)
// =========================================================================
Route::middleware(['tenant.bootstrap'])->group(function () {

    // Dynamic Clinic Workspace Root (e.g., http://metro-health.localhost:8000/)
    // This serves as the localized landing or login portal entry point
    Route::get('/', function () {
        return redirect()->route('login');
    });

    // Load ALL default Breeze routes (Login, Logout, Clinic Staff Registration, etc.)
    // Wrapping it here means Breeze now automatically targets the active Tenant Database!
    require __DIR__.'/auth.php';

    // Secured Clinic App Interface Dashboard
    Route::get('/dashboard', function () {
        return Inertia::render('Dashboard');
    })->middleware(['auth', 'verified'])->name('dashboard');

    // Clinic Staff User Profile Controls
    Route::middleware('auth')->group(function () {
        Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
        Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
        Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
    });

});