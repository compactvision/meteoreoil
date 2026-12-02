<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Artisan;
use Tests\TestCase;

class ProductVerificationTest extends TestCase
{
    use RefreshDatabase;

    public function test_issued_codes_can_be_checked_and_repeat_checks_are_reported(): void
    {
        $this->assertSame(0, Artisan::call('meteore:issue-product-codes', [
            'product' => 'sae-40',
            'batch' => 'LOT-2026',
        ]));
        $this->assertSame(1, preg_match('/^[A-F0-9]{32}/', Artisan::output(), $matches));
        $code = $matches[0];
        $this->assertDatabaseHas('meteore_product_codes', [
            'hash' => hash('sha256', $code),
            'product_slug' => 'sae-40',
            'scans' => 0,
        ]);

        $this->postJson('/verification-produit', ['code' => strtolower(implode('-', str_split($code, 8)))])
            ->assertOk()
            ->assertJson(['status' => 'registered', 'product' => 'SAE40', 'batch' => 'LOT-2026']);

        $this->postJson('/verification-produit', ['code' => $code])
            ->assertOk()
            ->assertJsonPath('status', 'previously_checked');

        $this->postJson('/verification-produit', ['code' => str_repeat('F', 32)])
            ->assertOk()
            ->assertJsonPath('status', 'unknown');
    }

    public function test_verification_validates_input_types_and_formats(): void
    {
        foreach (['INVALID', ['nested' => 'code']] as $code) {
            $this->postJson('/verification-produit', ['code' => $code])
                ->assertUnprocessable()
                ->assertJsonValidationErrors('code');
        }
    }
}
