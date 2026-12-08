<?php

return [
    'warning_threshold'  => 80,
    'exceeded_threshold' => 100,

    'transactions' => [
        'table'           => 'transactions',
        'user_column'     => 'user_id',
        'category_column' => 'trans_category_id',
        'amount_column'   => 'amount',
        'date_column'     => 'transaction_date',
        'type_column'     => 'type',
        'expense_value'   => 'expense',
    ],
];
