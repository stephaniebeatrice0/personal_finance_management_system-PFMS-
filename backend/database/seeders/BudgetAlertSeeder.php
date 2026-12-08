<?php

namespace Database\Seeders;

use App\Models\BudgetAlert;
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
            BudgetAlert::firstOrCreate(['name' => $name]);
        }
    }
}
