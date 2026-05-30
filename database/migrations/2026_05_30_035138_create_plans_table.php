<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
       Schema::connection('landlord')->create('plans', function (Blueprint $table) {
            $table->id();
            $table->string('name');         // e.g., 'Basic', 'Premium Clinic', 'Enterprise Hospital'
            $table->string('slug')->unique(); // e.g., 'basic', 'premium', 'enterprise'
            $table->text('description')->nullable();
            $table->enum('interval', ['monthly', 'yearly'])->default('monthly');
            $table->integer('price'); // In cents! (e.g., 2900 for $29.00) to avoid floating-point issues
            
            // Feature Quotas / Limits
            $table->integer('max_users')->default(5);      // Limit on staff accounts
            $table->integer('max_patients')->default(500);  // Limit on patient records
            $table->boolean('has_realtime_chat')->default(false); // Feature toggle
            
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::connection('landlord')->dropIfExists('plans');
    }
};
