<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('diagnoses', function (Blueprint $table) {
            $table->id();
            $table->foreignId('encounter_id')->constrained('encounters')->onDelete('cascade');
            $table->foreignId('patient_id')->constrained('patients')->onDelete('cascade');
            
            $table->string('coding_system')->default('ICD-10'); // ICD-10, SNOMED-CT
            $table->string('code_identifier', 20);              // e.g., "I10" (Essential Hypertension)
            $table->string('description');                      // Standard lookup phrase
            
            // provisional, differential, definitive, resolved
            $table->string('resolution_status')->default('provisional'); 
            $table->text('resolution_notes')->nullable();
            
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('diagnoses');
    }
};