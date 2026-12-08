<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Str;

class BudgetAlert extends Model
{
    protected $fillable = ['user_id', 'budget_id', 'alert_level_id', 'window_start', 'message', 'read_at'];

    protected $casts   = ['window_start' => 'date', 'read_at' => 'datetime'];
    protected $appends = ['level'];
    protected $hidden  = ['alert_level_id', 'alertLevel'];

    public function budget(): BelongsTo
    {
        return $this->belongsTo(Budget::class);
    }

    public function alertLevel(): BelongsTo
    {
        return $this->belongsTo(BudgetSpendLevel::class, 'alert_level_id');
    }

    /** warning | exceeded | projected */
    public function getLevelAttribute(): ?string
    {
        return $this->alertLevel ? Str::lower($this->alertLevel->name) : null;
    }
}
