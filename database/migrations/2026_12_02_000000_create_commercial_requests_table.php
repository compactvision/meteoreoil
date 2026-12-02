<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('commercial_requests', function (Blueprint $table) {
            $table->id();
            $table->string('kind', 30);
            $table->string('name', 150);
            $table->string('email', 254);
            $table->string('phone', 50)->nullable();
            $table->string('company', 150)->nullable();
            $table->char('country', 2)->nullable();
            $table->string('city', 100)->nullable();
            $table->string('sector', 150)->nullable();
            $table->text('network')->nullable();
            $table->text('capacity')->nullable();
            $table->string('subject', 200)->nullable();
            $table->text('message')->nullable();
            $table->timestamp('created_at');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('commercial_requests');
    }
};
