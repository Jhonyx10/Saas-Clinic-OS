<?php

namespace App\Services;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;

class TenantPlan
{
    public static function getQuota(string $key)
    {
        // Get the active tenant structural scope context
        $tenantId = config('tenant.id'); 

        return Cache::tags(['tenant_quota'])->remember("quota_{$key}", now()->addHours(6), function () use ($tenantId, $key) {
            return DB::connection('landlord')
                ->table('subscriptions')
                ->join('plans', 'subscriptions.plan_id', '=', 'plans.id')
                ->where('subscriptions.tenant_id', $tenantId)
                ->where('subscriptions.status', 'active')
                ->value("plans.{$key}");
        });
    }
}