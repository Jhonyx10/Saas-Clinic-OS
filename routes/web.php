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
    Route::get('/', function() {
        return Inertia::render('Landlord/Welcome');
    })->name('landlord.home');

    // The SaaS enterprise signup engine (Creating new clinic instances)
    Route::get('/register-company', function () {
    return Inertia::render('Auth/RegisterTenant');
})->name('register-company');

Route::post('/register-company', [TenantRegisterController::class, 'storeRegistrationSession']);

Route::get('/register/select-plan', [TenantRegisterController::class, 'showPlanSelection'])->name('register.plans');
Route::post('/register/select-plan', [TenantRegisterController::class, 'completeProvisioning']);
Route::get('/register/cancel', [TenantRegisterController::class, 'cancelRegistration'])->name('register.cancel');
});


// =========================================================================
// 2. TENANT ISOLATED ROUTES (Accessible ONLY via clinic subdomains)
// =========================================================================
Route::middleware(['tenant.bootstrap'])->group(function () {

    // Dynamic Clinic Workspace Root (e.g., http://metro-health.localhost:8000/)
    // This serves as the localized landing or login portal entry point
    Route::get('/', function () {
        $tenant = app('currentTenant');
        return Inertia::render('Tenant/Welcome', [
            'tenantName' => $tenant->name
        ]);
    })->name('tenant.home');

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