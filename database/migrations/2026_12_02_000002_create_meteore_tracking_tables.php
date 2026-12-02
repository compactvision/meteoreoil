<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('meteore_page_views', function (Blueprint $table) {
            $table->date('date');
            $table->string('page', 40);
            $table->string('locale', 2);
            $table->unsignedBigInteger('views');
            $table->primary(['date', 'page', 'locale']);
        });

        Schema::create('meteore_product_codes', function (Blueprint $table) {
            $table->string('hash', 64)->primary();
            $table->string('product_slug', 100);
            $table->string('batch', 100);
            $table->unsignedInteger('scans')->default(0);
            $table->timestamp('created_at');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('meteore_product_codes');
        Schema::dropIfExists('meteore_page_views');
    }
};
