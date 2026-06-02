<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\Auth\TenantRegisterController;
use App\Http\Controllers\Landlord\SuperadminController;
use App\Http\Controllers\Landlord\LandlordAuthController;
use App\Http\Controllers\Tenant\DashboardController;
use App\Http\Controllers\Tenant\StaffController;
use App\Http\Controllers\Tenant\PatientsController;
use App\Http\Controllers\Tenant\AppointmentController;
use App\Http\Controllers\Tenant\BillingController;
use App\Http\Controllers\Tenant\ChatController;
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

    // Superadmin Auth Login Routes (Create a LandlordLoginController to handle these)
   Route::middleware('guest:landlord')->group(function () {
        Route::get('/hq-login', [LandlordAuthController::class, 'showLogin'])->name('landlord.login');
        Route::post('/hq-login', [LandlordAuthController::class, 'login']);
    });

    // Handle session destruction safely
    Route::post('/hq-logout', [LandlordAuthController::class, 'logout'])->name('landlord.logout');

    // SECURED Landlord Management Panel
    Route::middleware(['auth:landlord'])->prefix('hq-admin')->group(function () {
        Route::get('/dashboard', [SuperadminController::class, 'dashboard'])->name('landlord.dashboard');
        Route::get('/tenants', [SuperadminController::class, 'tenants'])->name('landlord.tenants');
        Route::get('/plans', [SuperadminController::class, 'plans'])->name('landlord.plans');
        Route::post('/plans', [SuperadminController::class, 'storePlan'])->name('landlord.plans.store');
    });
    
});


// =========================================================================
// 2. TENANT ISOLATED ROUTES (Accessible ONLY via clinic subdomains)
// =========================================================================
// We use a wildcard domain parameter {tenant} to completely isolate these from 'localhost'
Route::domain('{tenant}.localhost')->middleware(['tenant.bootstrap'])->group(function () {

    // Dynamic Clinic Workspace Root (e.g., http://metro-health.localhost:8000/)
    Route::get('/', function () {
        $tenant = app('currentTenant');
        return Inertia::render('Tenant/Welcome', [
            'tenantName' => $tenant->name
        ]);
    })->name('tenant.home');

    // Load ALL default Breeze routes targeting the localized Tenant Database
    require __DIR__.'/auth.php';

    // Secured Clinic App Interface Dashboard
    Route::get('/dashboard', [DashboardController::class, 'index'])->middleware(['auth', 'verified'])->name('dashboard');
    Route::get('/staff', [StaffController::class, 'index'])->middleware(['auth', 'verified'])->name('staff');
    Route::get('/patients', [PatientsController::class, 'index'])->middleware(['auth', 'verified'])->name('patients');
    Route::get('/appointment', [AppointmentController::class, 'index'])->middleware(['auth', 'verified'])->name('appointment');
    Route::get('/billing', [BillingController::class, 'index'])->middleware(['auth', 'verified'])->name('billing');
    Route::get('/chat', [ChatController::class, 'index'])->middleware(['auth', 'verified'])->name('chat');
    // Clinic Staff User Profile Controls
    Route::middleware('auth')->group(function () {
        Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
        Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
        Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
    });

});