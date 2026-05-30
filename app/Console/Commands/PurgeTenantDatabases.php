<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;

class PurgeTenantDatabases extends Command
{
    protected $signature = 'tenant:purge';
    protected $description = 'Drops all physical tenant databases starting with tenant_';

    public function handle()
    {
        if (!$this->confirm('Are you absolutely sure you want to delete ALL tenant databases? This cannot be undone!')) {
            return;
        }

        // 1. Fetch all databases on your local MySQL server
        $databases = DB::connection('landlord')->select('SHOW DATABASES');
        $purgedCount = 0;

        foreach ($databases as $db) {
            $dbName = current((array)$db);

            // 2. Target only databases that match your tenant naming pattern
            if (str_starts_with($dbName, 'tenant_')) {
                $this->info("Dropping database: {$dbName}");
                
                // 3. Execute raw drop statement safely
                DB::connection('landlord')->statement("DROP DATABASE `{$dbName}`");
                $purgedCount++;
            }
        }

        $this->info("Successfully deleted {$purgedCount} tenant databases!");
    }
}