<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('encounters', function (Blueprint $table) {
            $table->id();
            $table->foreignId('appointment_id')->nullable()->constrained('appointments')->onDelete('set null');
            $table->foreignId('patient_id')->constrained('patients')->onDelete('cascade');
            $table->foreignId('doctor_id')->constrained('users')->onDelete('cascade');
            
            // Vitals Tracking Block
            $table->string('blood_pressure', 20)->nullable(); // e.g., "120/80"
            $table->decimal('temperature', 4, 1)->nullable();  // e.g., 36.5 (Celsius)
            $table->integer('heart_rate')->nullable();         // e.g., 72 (BPM)
            $table->integer('respiratory_rate')->nullable();   // e.g., 16 (RPM)
            
            $table->text('chief_complaint'); // What the patient says is wrong
            $table->text('clinical_notes')->nullable(); // Doctor's raw checkup notes
            
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('encounters');
    }
};