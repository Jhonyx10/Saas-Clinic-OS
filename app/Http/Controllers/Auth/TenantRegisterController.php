<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\Tenant;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Inertia\Inertia;

class TenantRegisterController extends Controller
{
    /**
     * Show the central SaaS registration view.
     */
    public function create()
    {
        return Inertia::render('Auth/RegisterTenant');
    }

    /**
     * Handle an incoming tenant registration request.
     */
   public function store(Request $request)
    {
        // 1. Strict validation to protect against injections
        $request->validate([
            'company_name'      => 'required|string|max:255',
            'subdomain' => 'required|alpha|max:50|unique:landlord.tenants,subdomain',
            'email'     => 'required|string|email|max:255',
            'password'  => 'required|string|min:8|confirmed',
        ]);

        $subdomain = Str::slug($request->subdomain);
        $dbName = 'tenant_' . str_replace('-', '_', $subdomain);

        try {
            Log::info("SaaS Provisioning Started: Attempting to create database [{$dbName}]");
            
            // Step A: Create physical database structure
            DB::connection('landlord')->statement("CREATE DATABASE `{$dbName}` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;");
            Log::info("SaaS Provisioning Step 3 Passed: Database created successfully.");

            // Step B: Write the tracking record inside a small isolated landlord transaction block
            DB::connection('landlord')->transaction(function () use ($request, $subdomain, $dbName) {
                Tenant::create([
                    'name'        => $request->company_name,
                    'subdomain'   => $subdomain,
                    'db_name'     => $dbName,
                    'db_username' => env('DB_USERNAME', 'root'), 
                    'db_password' => env('DB_PASSWORD', ''),
                    'status'      => 'active',
                ]);
            });
            Log::info("SaaS Provisioning Step 4 Passed: Landlord record written safely.");

            // Step C: Switch the template connection context configurations over to our target database
            Config::set('database.connections.tenant.database', $dbName);
            DB::purge('tenant');
            DB::reconnect('tenant');
            Log::info("SaaS Provisioning Step 6 Passed: Target database connection context reconfigured.");

            // Step D: Run schema migration blueprints on the newly linked isolated schema profile
            Log::info("SaaS Provisioning Step 7 Starting: Running tenant folder migrations...");
            Artisan::call('migrate', [
                '--database' => 'tenant',
                '--path'     => 'database/migrations/tenant', 
                '--force'    => true,
            ]);
            Log::info("SaaS Provisioning Step 7 Passed: Migrations finished executing.");

            // Step E: Seed the master Administrative profile details into the user workspace
            DB::connection('tenant')->table('users')->insert([
                'name'       => $request->company_name . ' Admin',
                'email'      => $request->email,
                'password'   => Hash::make($request->password),
                'role'       => 'admin',
                'created_at' => now(),
                'updated_at' => now(),
            ]);
            Log::info("SaaS Provisioning Step 8 Passed: Administrative user bootstrapped inside tenant workspace.");
            Log::info("SaaS Onboarding Completed Successfully for [{$subdomain}]!");

            // Send back a clean JSON redirect string directly back to our front-end Axios tracker
            return response()->json([
                'success' => true,
                'message' => 'Workspace provisioned successfully!',
                'redirect_url' => "http://{$subdomain}.localhost:8000/login"
            ]);

        } catch (\Exception $e) {
            // Log complete failure metrics
            Log::error("SaaS Onboarding System Failure encountered during workspace deployment!", [
                'subdomain' => $subdomain,
                'db_name'   => $dbName,
                'error_message' => $e->getMessage(),
                'file'      => $e->getFile(),
                'line'      => $e->getLine(),
                'trace'     => $e->getTraceAsString()
            ]);

            return response()->json([
                'errors' => [
                    'company_name' => ['Failed to provision workspace infrastructure: ' . $e->getMessage()]
                ]
            ], 422);
        }
    }
}
