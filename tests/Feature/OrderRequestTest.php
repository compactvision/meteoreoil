<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Str;
use Tests\TestCase;

class OrderRequestTest extends TestCase
{
    use RefreshDatabase;

    public function test_it_records_market_and_packaging_and_returns_the_same_reference_on_retry(): void
    {
        $lines = [
            ['productId' => 1, 'size' => 5, 'pack' => 'carton', 'quantity' => 3],
            ['productId' => 1, 'size' => 210, 'pack' => 'pallet', 'quantity' => 1],
        ];
        $order = array_merge($this->contactDetails(), ['lines' => $lines]);

        $result = $this->postJson(route('orders.store'), $order)->assertCreated();
        $reference = $result->json('id');
        $this->postJson(route('orders.store'), $order)->assertCreated()->assertJsonPath('id', $reference);

        $this->assertDatabaseCount('order_requests', 1);
        $this->assertDatabaseHas('order_requests', [
            'id' => $reference,
            'country' => 'CD',
            'city' => 'Kinshasa',
            'currency' => 'CDF',
            'fulfillment' => 'pickup',
            'payment' => 'mpesa',
            'lines' => json_encode($lines, JSON_THROW_ON_ERROR),
        ]);
    }

    public function test_it_rejects_inconsistent_market_order_lines(): void
    {
        $invalid = [
            ['productId' => 22, 'size' => 1, 'pack' => 'unit', 'quantity' => 1],
            ['productId' => 1, 'size' => 210, 'pack' => 'carton', 'quantity' => 1],
            ['productId' => 1, 'size' => 5, 'pack' => 'drum', 'quantity' => 1],
        ];

        foreach ($invalid as $line) {
            $this->postJson(route('orders.store'), array_merge($this->contactDetails(), ['lines' => [$line]]))
                ->assertUnprocessable()
                ->assertJsonValidationErrors('lines');
        }

        $this->assertDatabaseCount('order_requests', 0);
    }

    /** @return array<string, string> */
    private function contactDetails(): array
    {
        return [
            'request_key' => Str::uuid()->toString(),
            'name' => 'Client test',
            'email' => 'client@example.test',
            'country' => 'CD',
            'city' => 'Kinshasa',
            'currency' => 'CDF',
            'fulfillment' => 'pickup',
            'payment' => 'mpesa',
        ];
    }
}
