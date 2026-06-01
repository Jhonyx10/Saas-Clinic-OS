<?php

namespace App\Http\Controllers\Landlord;

use App\Http\Controllers\Controller;
use App\Models\Landlord\Tenant;
use App\Models\Landlord\Plan;
use App\Models\Landlord\Subscription;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Str;

class SuperadminController extends Controller
{
    // 1. Dashboard Landing Overview
    public function dashboard()
    {
        $totalClinics = Tenant::count();
        $activeTrials = Subscription::where('status', 'trialing')->count();
        $activePaid = Subscription::where('status', 'active')->count();

        // Calculate Monthly Recurring Revenue (MRR) from active paid tiers
        $mrrCents = Subscription::where('status', 'active')
            ->join('plans', 'subscriptions.plan_id', '=', 'plans.id')
            ->sum('plans.price');

        return Inertia::render('Landlord/Dashboard', [
            'stats' => [
                'total_clinics' => $totalClinics,
                'active_trials' => $activeTrials,
                'active_paid' => $activePaid,
                'mrr' => $mrrCents / 100
            ]
        ]);
    }

    // 2. Tenant Registry List Monitoring
    public function tenants()
    {
        // Load tenants with their latest subscription status and the tier package name
        $tenants = Tenant::with(['activeSubscription.plan'])->latest()->get();

        return Inertia::render('Landlord/TenantsList', [
            'tenants' => $tenants
        ]);
    }

    // 3. Subscription Management & Tier Blueprints
    public function plans()
    {
        $plans = Plan::withCount('subscriptions')->get();

        return Inertia::render('Landlord/PlansManager', [
            'plans' => $plans
        ]);
    }

    // 4. Create new platform subscription packages
    public function storePlan(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'price' => 'required|numeric|min:0', // Inputted as standard decimal dollar amount
            'max_users' => 'required|integer|min:1',
            'max_patients' => 'required|integer|min:1',
            'has_realtime_chat' => 'required|boolean'
        ]);

        Plan::create([
            'name' => $validated['name'],
            'slug' => Str::slug($validated['name']),
            'description' => $validated['description'],
            'price' => $validated['price'] * 100, // Stored safely as integers/cents
            'max_users' => $validated['max_users'],
            'max_patients' => $validated['max_patients'],
            'has_realtime_chat' => $validated['has_realtime_chat'],
        ]);

        return back()->with('success', 'New operational plan created successfully!');
    }
}