<?php

namespace Database\Seeders;

use App\Models\BudgetSpendLevel;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class BudgetAlertSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
         foreach (['Warning', 'Exceeded', 'Projected'] as $name) {
            BudgetSpendLevel::firstOrCreate(['name' => $name, 'created_by' => 2]);
        }
    }
}
