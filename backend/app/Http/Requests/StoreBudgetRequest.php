<?php

namespace App\Http\Requests;

use App\Models\Budget;
use App\Models\BudgetScope;
use App\Models\Recurrence;
use App\Models\TransactionCategory;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreBudgetRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        $this->merge(['scope' => $this->input('scope', 'overall')]);
    }

    protected function isCategory(): bool
    {
        return $this->input('scope') === 'category';
    }

    public function rules(): array
    {
        return ['scope' => ['required', Rule::in(['overall', 'category'])]]
            + $this->sharedRules($this->isCategory());
    }

    /** Rules common to create and update. */
    protected function sharedRules(bool $isCategory): array
    {
        $isCustom   = Budget::periodKeyFor((int) $this->input('period_type_id')) === 'custom';
        $categories = (new TransactionCategory)->getTable();

        return [
            'name'            => ['required', 'string', 'max:120'],
            'amount'          => ['required', 'numeric', 'gt:0', 'max:999999999999'],
            'period_type_id'  => [
                'required',
                'integer',
                Rule::exists((new Recurrence)->getTable(), 'id'),
                fn($attr, $value, $fail) => in_array(Budget::periodKeyFor((int) $value), Budget::PERIODS, true)
                    || $fail('This recurrence cannot be used for budgets.'),
            ],
            'start_date'      => ['required', 'date'],
            'end_date'        => [
                'nullable',
                'date',
                'after_or_equal:start_date',
                Rule::requiredIf($isCustom && !$this->filled('duration_months'))
            ],
            'duration_months' => [
                'nullable',
                'integer',
                'between:1,60',
                Rule::requiredIf($isCustom && !$this->filled('end_date'))
            ],
            'notes'           => ['nullable', 'string', 'max:1000'],

            'trans_category_id' => [
                Rule::requiredIf($isCategory),
                'nullable',
                'integer',
                Rule::exists($categories, 'id')
            ],
            'parent_id'       => [
                'nullable',
                'integer',
                fn($attr, $value, $fail) => Budget::whereKey($value)
                    ->ownedBy($this->user()->id)
                    ->ofScope(BudgetScope::OVERALL)
                    ->exists() || $fail('The selected overall budget is invalid.'),
            ],

            // category budgets cannot carry allocations
            'allocations'                     => [$isCategory ? 'prohibited' : 'nullable', 'array'],
            'allocations.*.trans_category_id' => ['required', 'integer', 'distinct', Rule::exists($categories, 'id')],
            'allocations.*.amount'            => ['required', 'numeric', 'gt:0'],
        ];
    }
}
