<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('prescriptions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('encounter_id')->constrained('encounters')->onDelete('cascade');
            $table->foreignId('patient_id')->constrained('patients')->onDelete('cascade');
            $table->foreignId('doctor_id')->constrained('users')->onDelete('cascade');
            
            $table->string('medication_name'); // e.g., Amoxicillin 500mg
            $table->string('dosage');          // e.g., 1 tablet
            $table->string('frequency');       // e.g., Three times a day
            $table->string('duration');        // e.g., 7 Days
            $table->text('instructions')->nullable(); // e.g., Take after meals
            
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('prescriptions');
    }
};