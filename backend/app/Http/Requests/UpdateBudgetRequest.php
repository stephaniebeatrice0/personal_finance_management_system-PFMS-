<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateBudgetRequest extends StoreBudgetRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        abort_unless($this->route('budget')->isOwnedBy($this->user()), 404);

        return true;
    }
    protected function prepareForValidation(): void
    {
        // scope is immutable on update, so nothing is merged
    }

    protected function isCategory(): bool
    {
        return !$this->route('budget')->isOverall();
    }
    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $rules = $this->sharedRules($this->isCategory());

        $rules['parent_id'][] = Rule::notIn([$this->route('budget')->id]);

        return $rules;
    }
}
