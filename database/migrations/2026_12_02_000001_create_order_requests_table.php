<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('order_requests', function (Blueprint $table) {
            $table->id();
            $table->uuid('request_key')->unique();
            $table->string('name', 150);
            $table->string('company', 150)->nullable();
            $table->string('email', 254);
            $table->string('phone', 50)->nullable();
            $table->char('country', 2);
            $table->string('city', 150);
            $table->string('postal_code', 24)->nullable();
            $table->char('currency', 3);
            $table->string('fulfillment', 12);
            $table->string('payment', 16);
            $table->text('message')->nullable();
            $table->json('lines');
            $table->timestamp('created_at');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('order_requests');
    }
};
