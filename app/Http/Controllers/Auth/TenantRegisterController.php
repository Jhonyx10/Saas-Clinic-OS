<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Log;
use App\Models\Landlord\Tenant;
use App\Models\Landlord\Plan;
use App\Models\Landlord\Subscription;
use Inertia\Inertia;

class TenantRegisterController extends Controller
{
    // ACTION A: Handle the initial form registration metadata
    public function storeRegistrationSession(Request $request)
    {
        $request->validate([
            'company_name'      => 'required|string|max:255',
            'subdomain' => 'required|alpha|max:50|unique:landlord.tenants,subdomain',
            'email'     => 'required|string|email|max:255',
            'password'  => 'required|string|min:8|confirmed',
        ]);

        // Stash registration parameters safely in the central session state
        session(['pending_tenant_registration' => [
            'name' => $request->company_name,
            'subdomain' => Str::slug($request->subdomain),
            'email' => $request->email,
            'password' => Hash::make($request->password),
        ]]);

        return response()->json([
            'success' => true,
            'redirect_url' => route('register.plans')
        ]);
    }

    // ACTION B: Serve up the dynamic plan interface
    public function showPlanSelection()
    {
        // Guard checking: send them back if they hit this route without filling out step 1
        if (!session()->has('pending_tenant_registration')) {
            return redirect()->route('register-company');
        }

        // Fetch your plans from the landlord table
        $plans = Plan::all();

        return Inertia::render('Auth/SelectPlan', [
            'plans' => $plans
        ]);
    }

    // ACTION C: Commit infrastructure provisioning once plan selection is approved
    public function completeProvisioning(Request $request)
    {
        $request->validate([
            'plan_slug' => 'required|string|exists:landlord.plans,slug'
        ]);

        if (!session()->has('pending_tenant_registration')) {
            return response()->json(['error' => 'Registration data expired. Please try again.'], 422);
        }

        $registrationData = session('pending_tenant_registration');
        $subdomain = $registrationData['subdomain'];
        $dbName = 'tenant_' . str_replace('-', '_', $subdomain);

        try {
            // 1. Build physical isolation database
            DB::connection('landlord')->statement("CREATE DATABASE `{$dbName}` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;");

            // 2. Map structures inside Landlord core tables
            DB::connection('landlord')->transaction(function () use ($registrationData, $subdomain, $dbName, $request) {
                $tenant = Tenant::create([
                    'name'        => $registrationData['name'],
                    'subdomain'   => $subdomain,
                    'db_name'     => $dbName,
                    'db_username' => env('DB_USERNAME', 'root'),
                    'db_password' => env('DB_PASSWORD', ''),
                    'status'      => 'active',
                ]);

                $selectedPlan = Plan::where('slug', $request->plan_slug)->first();

                Subscription::create([
                    'tenant_id'     => $tenant->id,
                    'plan_id'       => $selectedPlan->id,
                    'status'        => 'trialing',
                    'trial_ends_at' => now()->addDays(14),
                    'ends_at'       => now()->addDays(14),
                ]);
            });

            // 3. Switch Connection over to fresh tenant database template context
            Config::set('database.connections.tenant.database', $dbName);
            DB::purge('tenant');
            DB::reconnect('tenant');

            // 4. Migrate tables structural blueprints
            Artisan::call('migrate', [
                '--database' => 'tenant',
                '--path'     => 'database/migrations/tenant',
                '--force'    => true,
            ]);

            // 5. Seed Administrative Profile
            DB::connection('tenant')->table('users')->insert([
                'name'       => $registrationData['name'] . ' Admin',
                'email'      => $registrationData['email'],
                'password'   => $registrationData['password'],
                'role'       => 'admin',
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            // Clear the staging cache memory
            session()->forget('pending_tenant_registration');

            return response()->json([
                'success' => true,
                'redirect_url' => "http://{$subdomain}.localhost:8000/"
            ]);

        } catch (\Exception $e) {
            Log::error("SaaS Deployment Failure: " . $e->getMessage());
            return response()->json(['error' => 'Provisioning Failed: ' . $e->getMessage()], 500);
        }
    }

    // ACTION D: Explicitly clear step 1 state memory if they hit cancel
    public function cancelRegistration()
    {
        session()->forget('pending_tenant_registration');
        return redirect()->route('register-company');
    }
}