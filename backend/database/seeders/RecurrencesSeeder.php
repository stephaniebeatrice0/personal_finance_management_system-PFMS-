<?php

namespace Database\Seeders;

use App\Models\Recurrence;
use Illuminate\Database\Seeder;

class RecurrencesSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        foreach (['One-time', 'Weekly', 'Monthly', 'Custom'] as $name) {
            Recurrence::firstOrCreate(['name' => $name, 'created_by' => 2]);
        }
    }
}
