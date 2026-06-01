<?php

namespace App\Models\Tenant;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Prescription extends Model
{
    protected $fillable = [
        'encounter_id', 'patient_id', 'doctor_id',
        'medication_name', 'dosage', 'frequency', 'duration', 'instructions'
    ];

    /**
     * Auto-assign patient context on model creation.
     */
    protected static function booted(): void
    {
        static::creating(function (Prescription $prescription) {
            if ($prescription->encounter_id && !$prescription->patient_id) {
                $prescription->patient_id = $prescription->encounter->patient_id;
            }
        });
    }

    public function encounter(): BelongsTo
    {
        return $this->belongsTo(Encounter::class);
    }
}