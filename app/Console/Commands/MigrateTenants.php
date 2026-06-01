<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\Landlord\Tenant;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Artisan;

class MigrateTenants extends Command
{
    protected $signature = 'tenants:migrate {--fresh : Wipe and re-run all migrations for tenants}';
    protected $description = 'Runs migrations across all registered tenant databases';

    public function handle()
    {
        // 1. Fetch all active tenants from the landlord database
        $tenants = Tenant::where('status', 'active')->get();

        if ($tenants->isEmpty()) {
            $this->info('No active tenants found to migrate.');
            return;
        }

        $action = $this->option('fresh') ? 'migrate:fresh' : 'migrate';

        foreach ($tenants as $tenant) {
            $this->info("--------------------------------------------");
            $this->info("Migrating Tenant: {$tenant->name} ({$tenant->db_name})");
            $this->info("--------------------------------------------");

            // 2. Dynamically swap the target context configuration
            Config::set('database.connections.tenant.database', $tenant->db_name);
            DB::purge('tenant');
            DB::reconnect('tenant');

            // 3. Execute the migration call target path safely
            Artisan::call($action, [
                '--database' => 'tenant',
                '--path'     => 'database/migrations/tenant',
                '--force'    => true,
            ]);

            $this->info(Artisan::output());
        }

        $this->info('🎉 All tenant migrations executed successfully!');
    }
}