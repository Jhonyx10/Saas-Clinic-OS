<?php

namespace App\Providers;

use Illuminate\Support\Facades\Vite;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Vite::prefetch(concurrency: 3);

        // Customize the redirect logic when an authenticated user hits a guest-only route.
        \Illuminate\Auth\Middleware\RedirectIfAuthenticated::redirectUsing(function ($request) {
            // Priority 1: Redirect Landlord users to the Landlord dashboard
            if (\Illuminate\Support\Facades\Auth::guard('landlord')->check()) {
                return route('landlord.dashboard');
            }

            // Priority 2: Redirect Tenant users to the Tenant dashboard
            // If URL::defaults('tenant') is set by TenantManager, route('dashboard') will work.
            return route('dashboard');
        });
    }
}
