<?php

namespace Database\Seeders;

use App\Models\Currency;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Symfony\Component\Intl\Currencies;

class CurrenciesSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
       foreach (Currencies::getNames('en') as $code => $name) {
            Currency::updateOrCreate(
                ['code' => $code],
                [
                    'name'   => $name,
                    'symbol' => Currencies::getSymbol($code, 'en'),
                    'created_by' => 2,
                ]
            );
        }
    }
}
