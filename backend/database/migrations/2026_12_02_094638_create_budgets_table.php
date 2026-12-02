<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('budgets', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->foreignId('parent_id')->nullable()->constrained('budgets')->cascadeOnDelete();
            $table->foreignId('trans_category_id')->nullable()->constrained('par_transaction_categories')->nullOnDelete();
            $table->string('scope', 16)->default('overall');      // overall | category
            $table->string('name');
            $table->decimal('amount', 14, 2);
            $table->foreignId('period_type_id')->constrained('par_recurrences')->cascadeOnDelete();
            $table->date('start_date');
            $table->date('end_date')->nullable();                
            $table->unsignedSmallInteger('duration_months')->nullable();
            $table->text('notes')->nullable();
            $table->foreignId('created_by')
                ->constrained('users')
                ->restrictOnDelete();
            $table->timestamp('created_at')->useCurrent();

            $table->foreignId('updated_by')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();
            $table->timestamp('updated_at')->nullable()->useCurrent()->useCurrentOnUpdate();
            $table->unique(['parent_id', 'category_id']);
            $table->index(['user_id', 'scope', 'period_type_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('budgets');
    }
};
