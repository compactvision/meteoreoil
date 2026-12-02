<?php

namespace App\Http\Controllers;

use App\Support\MeteoreCatalog;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;

class QuoteRequestController extends Controller
{
    public function __invoke(Request $request): JsonResponse
    {
        $productSizes = array_column(MeteoreCatalog::products(), 'sizes', 'id');
        $availableSizes = array_unique(array_merge(...array_values($productSizes)));

        $quote = $request->validate([
            'name' => ['required', 'string', 'max:150'],
            'company' => ['nullable', 'string', 'max:150'],
            'email' => ['required', 'email', 'max:254'],
            'phone' => ['nullable', 'string', 'max:50'],
            'country' => ['nullable', 'string', 'max:100'],
            'message' => ['nullable', 'string', 'max:5000'],
            'lines' => ['required', 'array', 'list', 'max:'.count($productSizes)],
            'lines.*' => ['required', 'array:productId,size,pack,quantity'],
            'lines.*.productId' => ['required', 'integer', Rule::in(array_keys($productSizes)), 'distinct'],
            'lines.*.size' => ['required', 'integer', Rule::in($availableSizes)],
            'lines.*.pack' => ['required', Rule::in(['bidons', 'cartons', 'futs'])],
            'lines.*.quantity' => ['required', 'integer', 'between:1,10000'],
        ]);

        foreach ($quote['lines'] as $line) {
            $sizes = $productSizes[(int) $line['productId']];
            if (! in_array((int) $line['size'], $sizes, true)) {
                throw ValidationException::withMessages(['lines' => __('validation.in', ['attribute' => 'lines'])]);
            }
        }

        $id = DB::table('quote_requests')->insertGetId(array_merge($quote, [
            'lines' => json_encode($quote['lines'], JSON_THROW_ON_ERROR),
            'created_at' => now(),
        ]));

        return response()->json(['id' => $id], 201);
    }
}
