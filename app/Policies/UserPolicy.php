<?php

namespace App\Policies;

use App\Models\Tenant\User;
use App\Services\TenantPlan;

class UserPolicy
{
    public function create(User $user)
    {
        // 1. Count how many users currently exist in THIS tenant's database
        $currentStaffCount = User::count();

        // 2. Fetch the maximum allowed limit from the landlord plan template rules
        $maxAllowed = TenantPlan::getQuota('max_users');

        // 3. Reject or approve the execution process block
        return $currentStaffCount < $maxAllowed;
    }
}