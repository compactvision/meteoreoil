<?php

namespace App\Http\Controllers;

use App\Support\MeteoreCatalog;
use App\Support\MeteoreMarkets;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;

class OrderRequestController extends Controller
{
    public function __invoke(Request $request): JsonResponse
    {
        $productSizes = array_column(MeteoreCatalog::products(), 'sizes', 'id');

        $order = $request->validate([
            'request_key' => ['required', 'uuid'],
            'name' => ['required', 'string', 'max:150'],
            'company' => ['nullable', 'string', 'max:150'],
            'email' => ['required', 'email', 'max:254'],
            'phone' => ['nullable', 'string', 'max:50'],
            'country' => ['required', Rule::in(MeteoreMarkets::countryCodes())],
            'city' => ['required', 'string', 'max:150'],
            'postal_code' => ['nullable', 'string', 'max:24'],
            'currency' => ['required', 'regex:/^[A-Z]{3}$/'],
            'fulfillment' => ['required', Rule::in(['delivery', 'pickup'])],
            'payment' => ['required', Rule::in(['confirm', 'card', 'bank_transfer', 'wave', 'orange_money', 'mpesa', 'mobile_money'])],
            'message' => ['nullable', 'string', 'max:2000'],
            'lines' => ['required', 'array', 'list', 'max:50'],
            'lines.*' => ['required', 'array:productId,size,pack,quantity'],
            'lines.*.productId' => ['required', 'integer', Rule::in(array_keys($productSizes))],
            'lines.*.size' => ['required', 'integer'],
            'lines.*.pack' => ['required', Rule::in(['unit', 'carton', 'drum', 'pallet'])],
            'lines.*.quantity' => ['required', 'integer', 'between:1,10000'],
        ]);

        $lines = [];
        foreach ($order['lines'] as $line) {
            $product = (int) $line['productId'];
            $size = (int) $line['size'];
            $pack = $line['pack'];
            $key = "$product:$size:$pack";
            if (! in_array($size, $productSizes[$product], true)
                || ($size === 210 && ! in_array($pack, ['drum', 'pallet'], true))
                || ($size !== 210 && $pack === 'drum')
                || isset($lines[$key])) {
                throw ValidationException::withMessages(['lines' => __('validation.in', ['attribute' => 'lines'])]);
            }

            $lines[$key] = ['productId' => $product, 'size' => $size, 'pack' => $pack, 'quantity' => (int) $line['quantity']];
        }

        $order['request_key'] = strtolower($order['request_key']);
        $order['lines'] = json_encode(array_values($lines), JSON_THROW_ON_ERROR);
        $order['created_at'] = now();

        DB::table('order_requests')->upsert($order, ['request_key'], ['request_key']);
        $id = DB::table('order_requests')->useWritePdo()->where('request_key', $order['request_key'])->value('id');

        return response()->json(['id' => $id], 201);
    }
}
