<?php

namespace App\Http\Middleware;

use Closure;
use App\Models\Tenant;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Config;
use Symfony\Component\HttpFoundation\Response;

class TenantManager
{
    /**
     * Handle an incoming request.
     */
    public function handle(Request $request, Closure $next): Response
    {
        $host = $request->getHost(); // Returns just the domain, no port
        $hostParts = explode('.', $host);

        // Standard landlord check
        if (count($hostParts) < 2 || $hostParts[0] === 'localhost' || $hostParts[0] === 'www') {
            return $next($request);
        }

        $subdomain = $hostParts[0];

        // Query the central landlord database to find this clinical workspace
        $tenant = Tenant::where('subdomain', $subdomain)->where('status', 'active')->first();

        if (!$tenant) {
            abort(404, 'Medical workspace not found or has been suspended.');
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

        return $next($request);
    }
}