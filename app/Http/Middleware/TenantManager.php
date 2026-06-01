<?php

namespace App\Http\Middleware;

use Closure;
use App\Models\Landlord\Tenant;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Config;
use Inertia\Inertia; // FIX: Added missing import for the Inertia facade
use Symfony\Component\HttpFoundation\Response;

class TenantManager
{
    /**
     * Handle an incoming request.
     */
    public function handle(Request $request, Closure $next): Response
    {
        $host = $request->getHost(); // e.g., 'mhc.clinicos.test' or 'clinicos.test'
        $hostParts = explode('.', $host);

        // 1. FIX: Determine if we are on the central system domain or a child workspace
        $landlordDomains = ['.localhost', 'clinicos.test', 'www.clinicos.test', '127.0.0.1'];
        
        if (in_array($host, $landlordDomains)) {
            return $next($request);
        }


        // Extract the explicit workspace prefix string safely
        $subdomain = $hostParts[0];

        // Query the central landlord database to find this clinical workspace
        $tenant = Tenant::where('subdomain', $subdomain)->where('status', 'active')->first();

        if (!$tenant) {
            abort(404, 'Medical workspace not found or has been suspended.');
        }

        // 2. Subscription Guard Check
        $subscription = DB::connection('landlord')
            ->table('subscriptions')
            ->where('tenant_id', $tenant->id)
            ->first();

        if ($subscription && in_array($subscription->status, ['past_due', 'suspended'])) {
            // If they have billing issues, redirect them to a central lock page
            return Inertia::render('Errors/SubscriptionExpired', [
                'tenantName' => $tenant->name
            ]);
        }

        // Dynamically reconfigure the generic 'tenant' connection profile template
        Config::set('database.connections.tenant.database', $tenant->db_name);
        Config::set('database.connections.tenant.username', $tenant->db_username);
        Config::set('database.connections.tenant.password', $tenant->db_password);

        // Purge memory cache layers and boot up the new connection configurations
        DB::purge('tenant');
        DB::reconnect('tenant');

        // Set this dynamic connection as the global default for this entire request lifecycle
        DB::setDefaultConnection('tenant');

        // Bind the tenant record into the service container for easy app-wide access
        app()->instance('currentTenant', $tenant);

        // Inject the current tenant's subdomain into Laravel's URL defaults to automatically satisfy {tenant} route parameters
        \Illuminate\Support\Facades\URL::defaults(['tenant' => $tenant->subdomain]);

        return $next($request);
    }
}