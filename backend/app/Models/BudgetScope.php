<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class BudgetScope extends Model
{
    public const OVERALL  = 'Overall';
    public const CATEGORY = 'Category';

    protected $table = 'par_budget_scopes';
    protected $fillable = ['name', 'description'];
}
