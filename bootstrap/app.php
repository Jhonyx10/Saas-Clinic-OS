<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use App\Http\Middleware\TenantManager;
use App\Http\Middleware\UnboxInertiaForMobile;
use Laravel\Sanctum\Http\Middleware\EnsureFrontendRequestsAreStateful;
use Illuminate\Auth\Middleware\Authenticate;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware) {
        
        // 1. Define aliases so you can use them easily inside your route files
        $middleware->alias([
            'tenant.bootstrap' => TenantManager::class,
            'unbox.mobile'     => UnboxInertiaForMobile::class,
        ]);

        // FIX: Explicitly register Sanctum's state tracker to run on all web requests
        $middleware->web(prepend: [
            EnsureFrontendRequestsAreStateful::class,
        ], append: [
            \App\Http\Middleware\HandleInertiaRequests::class,
        ]);

        // 2. DEFINE PIPELINE PRIORITY (Solves the Sanctum Multi-Database Trap)
        $middleware->priority([
            TenantManager::class,                        // First: Switch DB connections dynamically
            EnsureFrontendRequestsAreStateful::class,    // Second: Handle browser states
            Authenticate::class,                         // Third: Look up Sanctum authentication tokens
        ]);

        // 3. DEFINE REDIRECTION LOGIC (Handle Landlord vs Tenant Login Paths)
        $middleware->redirectTo(
            guests: function ($request) {
                // If the user hits a 'localhost' route (Landlord), send them to HQ Login
                if ($request->getHost() === 'localhost') {
                    return '/hq-login';
                }
                
                // For all other subdomains, send them to the Tenant Login
                return '/login';
            }
        );

    })
    ->withExceptions(function (Exceptions $exceptions) {
        //
    })->create();