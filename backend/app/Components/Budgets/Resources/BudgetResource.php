<?php

namespace App\Components\Budgets\Resources;

use App\Models\Budget;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin Budget */
class BudgetResource extends JsonResource
{
    public function toArray($request): array
    {
        return [
            'id'                => $this->id,
            'scope'             => $this->scope_key,
            'parent_id'         => $this->parent_id,
            'trans_category_id' => $this->trans_category_id,
            'category'          => $this->whenLoaded('category', fn() => $this->category
                ? ['id' => $this->category->id, 'name' => $this->category->name] : null),
            'name'              => $this->name,
            'amount'            => (float) $this->amount,
            'period_type_id'    => $this->period_type_id,
            'period_type'       => $this->period_key,
            'period_type_name'  => $this->whenLoaded('periodType', fn() => $this->periodType?->name),
            'start_date'        => $this->start_date->toDateString(),
            'end_date'          => $this->end_date?->toDateString(),
            'duration_months'   => $this->duration_months,
            'notes'             => $this->notes,
            'status'            => $this->getAttribute('status'),
            'current_window'    => $this->getAttribute('current_window'),
            'allocations'       => self::collection($this->whenLoaded('allocations')),
            'allocation_summary' => $this->when(
                $this->getAttribute('allocation_summary') !== null,
                fn() => $this->getAttribute('allocation_summary')
            ),
        ];
    }
}
