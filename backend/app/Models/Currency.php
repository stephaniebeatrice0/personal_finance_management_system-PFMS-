<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Currency extends Model
{
    protected $table = 'par_currencies';

    protected $fillable = [
        'name',
        'code',
        'symbol',
        'created_by',
        'updated_by',
    ];

    public function transactions(): HasMany
    {
        return $this->hasMany(MoneyTransaction::class, 'currency_id');
    }
}
