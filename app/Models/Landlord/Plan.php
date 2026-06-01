<?php

namespace App\Models\Landlord;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Plan extends Model
{
    protected $connection = 'landlord'; // Force connection context

    protected $fillable = [
        'name',
        'slug',
        'description',
        'interval',
        'price',
        'max_users',
        'max_patients',
        'has_realtime_chat',
    ];

    public function subscriptions(): HasMany
    {
        return $this->hasMany(Subscription::class);
    }
}
