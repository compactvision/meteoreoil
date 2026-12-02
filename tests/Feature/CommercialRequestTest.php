<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class CommercialRequestTest extends TestCase
{
    use RefreshDatabase;

    public function test_it_stores_a_distributor_application_for_any_supported_market(): void
    {
        $application = [
            'kind' => 'partnership',
            'name' => 'Partner contact',
            'email' => 'partner@example.test',
            'phone' => '+64 21 000 0000',
            'company' => 'Example Distribution',
            'country' => 'NZ',
            'city' => 'Wellington',
            'sector' => 'Automotive distribution',
            'network' => 'Independent garages',
            'capacity' => 'Warehouse and regional delivery',
        ];

        $response = $this->postJson('/demandes-commerciales', $application)->assertCreated();

        $this->assertDatabaseHas('commercial_requests', [
            ...$application,
            'id' => $response->json('id'),
        ]);
    }

    public function test_it_rejects_an_incomplete_application_for_an_unknown_market(): void
    {
        $this->postJson('/demandes-commerciales', [
            'kind' => 'partnership',
            'name' => 'Partner contact',
            'email' => 'partner@example.test',
            'country' => 'XX',
        ])->assertUnprocessable()->assertJsonValidationErrors([
            'company', 'country', 'city', 'sector', 'network', 'capacity', 'phone',
        ]);

        $this->assertDatabaseCount('commercial_requests', 0);
    }

    public function test_it_stores_a_contact_enquiry_without_partnership_details(): void
    {
        $contact = [
            'kind' => 'contact',
            'name' => 'A customer',
            'email' => 'customer@example.test',
            'country' => 'CA',
            'subject' => 'Availability of hydraulic fluids',
            'message' => 'I am looking for ISO 68 hydraulic fluid.',
        ];

        $this->postJson('/demandes-commerciales', $contact)->assertCreated();

        $this->assertDatabaseHas('commercial_requests', $contact);
    }

    public function test_a_service_request_requires_a_callback_number(): void
    {
        $service = [
            'kind' => 'service',
            'name' => 'Fleet manager',
            'email' => 'fleet@example.test',
            'subject' => 'Fleet lubrication',
            'message' => 'I would like to discuss a maintenance plan.',
        ];

        $this->postJson('/demandes-commerciales', $service)
            ->assertUnprocessable()
            ->assertJsonValidationErrors('phone');

        $service['phone'] = '+1 202 555 0101';

        $this->postJson('/demandes-commerciales', $service)->assertCreated();

        $this->assertDatabaseHas('commercial_requests', $service);
        $this->assertDatabaseCount('commercial_requests', 1);
    }
}
