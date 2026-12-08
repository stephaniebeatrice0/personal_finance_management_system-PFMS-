<?php

namespace App\Components\Budgets\Requests;

use App\Models\TransactionCategory;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class SyncAllocationsRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $categories = (new TransactionCategory)->getTable();

        return [
            'allocations'                     => ['present', 'array'],
            'allocations.*.trans_category_id' => ['required', 'integer', 'distinct', Rule::exists($categories, 'id')],
            'allocations.*.amount'            => ['required', 'numeric', 'gt:0'],
        ];
    }
}
