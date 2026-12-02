<?php

namespace App\Http\Controllers;

use App\Support\MeteoreCatalog;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class ProductVerificationController extends Controller
{
    public function __invoke(Request $request): JsonResponse
    {
        $input = $request->validate(['code' => ['required', 'string', 'max:64']]);
        $code = strtoupper((string) preg_replace('/[\s-]+/', '', $input['code']));
        if (! preg_match('/^[A-F0-9]{32}$/', $code)) {
            throw ValidationException::withMessages(['code' => __('validation.regex', ['attribute' => 'code'])]);
        }

        $hash = hash('sha256', $code);

        $record = DB::transaction(function () use ($hash): ?object {
            $code = DB::table('meteore_product_codes')->where('hash', $hash);
            if ($code->increment('scans') === 0) {
                return null;
            }

            return $code->first();
        }, 3);

        if ($record === null) {
            return response()->json(['status' => 'unknown']);
        }

        return response()->json([
            'status' => $record->scans > 1 ? 'previously_checked' : 'registered',
            'product' => MeteoreCatalog::product($record->product_slug)['name'] ?? $record->product_slug,
            'batch' => $record->batch,
        ]);
    }
}
