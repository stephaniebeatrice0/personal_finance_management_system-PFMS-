<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Str;
use Illuminate\Database\Eloquent\Builder;

class Budget extends Model
{
    public const PERIODS = ['monthly', 'weekly', 'one_time', 'custom'];

    protected $fillable = [
        'user_id',
        'parent_id',
        'scope_id',
        'trans_category_id',
        'name',
        'amount',
        'period_type_id',
        'start_date',
        'end_date',
        'duration_months',
        'notes',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'amount'          => 'decimal:2',
        'start_date'      => 'date',
        'end_date'        => 'date',
        'duration_months' => 'integer',
    ];

    public function parent(): BelongsTo
    {
        return $this->belongsTo(self::class, 'parent_id');
    }

    public function allocations(): HasMany
    {
        return $this->hasMany(self::class, 'parent_id');
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(TransactionCategory::class, 'trans_category_id');
    }

    public function scope(): BelongsTo
    {
        return $this->belongsTo(BudgetScope::class, 'scope_id');
    }

    public function periodType(): BelongsTo
    {
        return $this->belongsTo(Recurrence::class, 'period_type_id');
    }

    public function scopeOwnedBy(Builder $q, int $userId): Builder
    {
        return $q->where('user_id', $userId);
    }

    public function scopeOfScope(Builder $q, string $name): Builder
    {
        return $q->whereHas('scope', fn($s) => $s->where('name', $name));
    }


    public static function periodKeyFor(?int $periodTypeId): string
    {
        return Str::slug(Recurrence::whereKey($periodTypeId)->value('name') ?? '', '_');
    }

    public function getPeriodKeyAttribute(): string
    {
        return Str::slug($this->periodType?->name ?? '', '_');
    }

    /** overall | category */
    public function getScopeKeyAttribute(): string
    {
        return Str::lower($this->scope?->name ?? '');
    }

    public function isOverall(): bool
    {
        return $this->scope_key === 'overall';
    }

    public function isOwnedBy($user): bool
    {
        return (int) $this->user_id === (int) $user->id;
    }
}