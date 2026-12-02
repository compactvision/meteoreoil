<?php

namespace App\Http\Controllers;

use App\Support\MeteoreMarkets;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;

class CommercialRequestController extends Controller
{
    public function __invoke(Request $request): JsonResponse
    {
        $inquiry = $request->validate([
            'kind' => ['required', Rule::in(['contact', 'service', 'partnership'])],
            'name' => ['required', 'string', 'max:150'],
            'email' => ['required', 'email', 'max:254'],
            'phone' => ['required_if:kind,partnership,service', 'nullable', 'string', 'max:50'],
            'company' => ['required_if:kind,partnership', 'nullable', 'string', 'max:150'],
            'country' => ['required_if:kind,partnership', 'nullable', Rule::in(MeteoreMarkets::countryCodes())],
            'city' => ['required_if:kind,partnership', 'nullable', 'string', 'max:100'],
            'sector' => ['required_if:kind,partnership', 'nullable', 'string', 'max:150'],
            'network' => ['required_if:kind,partnership', 'nullable', 'string', 'max:2000'],
            'capacity' => ['required_if:kind,partnership', 'nullable', 'string', 'max:2000'],
            'subject' => ['nullable', 'string', 'max:200'],
            'message' => ['required_unless:kind,partnership', 'nullable', 'string', 'max:5000'],
        ]);

        $id = DB::table('commercial_requests')->insertGetId([
            ...$inquiry,
            'created_at' => now(),
        ]);

        return response()->json(['id' => $id], 201);
    }
}
