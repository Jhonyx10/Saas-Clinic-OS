<?php

namespace App\Models\Tenant;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Diagnosis extends Model
{
    protected $fillable = [
        'encounter_id', 'patient_id', 'coding_system', 
        'code_identifier', 'description', 'resolution_status', 'resolution_notes'
    ];

    /**
     * Auto-assign patient context on model creation.
     */
    protected static function booted(): void
    {
        static::creating(function (Diagnosis $diagnosis) {
            // Automatically capture the patient_id from the encounter relation wrapper
            if ($diagnosis->encounter_id && !$diagnosis->patient_id) {
                $diagnosis->patient_id = $diagnosis->encounter->patient_id;
            }
        });
    }

    public function encounter(): BelongsTo
    {
        return $this->belongsTo(Encounter::class);
    }

    public function patient(): BelongsTo
    {
        return $this->belongsTo(Patient::class);
    }
}