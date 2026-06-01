<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Landlord\LandLordUser;
use Illuminate\Support\Facades\Hash;

class LandlordAdminSeeder extends Seeder
{
    public function run(): void
    {
        // Avoid inserting duplicate master identities
        LandLordUser::updateOrCreate(
            ['email' => 'superadmin@clinicos.test'],
            [
                'name'     => 'Master Superadmin',
                'password' => Hash::make('secret123'), // Change this in production!
            ]
        );
    }
}