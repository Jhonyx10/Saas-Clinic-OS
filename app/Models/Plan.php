<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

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

    protected $appends = ['price_monthly'];

    public function getPriceMonthlyAttribute()
    {
        return $this->attributes['price'] ?? 0;
    }
}
