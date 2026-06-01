<?php

namespace App\Models\Landlord;

use Illuminate\Database\Eloquent\Model;

class Subscription extends Model
{
    protected $connection = 'landlord'; // Force connection context

    protected $fillable = [
        'tenant_id',
        'plan_id',
        'status',
        'trial_ends_at',
        'ends_at',
    ];

    protected $casts = [
        'trial_ends_at' => 'datetime',
        'ends_at' => 'datetime',
    ];

    public function plan()
    {
        return $this->belongsTo(Plan::class);
    }
}
