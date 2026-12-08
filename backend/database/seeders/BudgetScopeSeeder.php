<?php

namespace Database\Seeders;

use App\Models\BudgetScope;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class BudgetScopeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
       foreach (['Overall', 'Category'] as $name) {
            BudgetScope::firstOrCreate(['name' => $name, 'created_by' => 2]);
        }
    }
}
