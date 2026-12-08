<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class BudgetSpendLevel extends Model
{
    public const WARNING   = 'Warning';
    public const EXCEEDED  = 'Exceeded';
    public const PROJECTED = 'Projected';

    protected $table = 'par_budget_spend_levels';

    protected $fillable = [
        'name',
        'description',
        'created_by',
        'updated_by',
    ];
}
