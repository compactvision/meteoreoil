<?php

use App\Http\Controllers\CommercialRequestController;
use App\Http\Controllers\MeteorePageController;
use App\Http\Controllers\OrderRequestController;
use App\Http\Controllers\ProductVerificationController;
use App\Http\Controllers\QuoteRequestController;
use Illuminate\Support\Facades\Route;

foreach (['' => '', 'en' => 'en.'] as $prefix => $name) {
    Route::prefix($prefix)->name($name)->group(function (): void {
        foreach (MeteorePageController::PAGES as $page => [$path]) {
            Route::get('/'.$path, [MeteorePageController::class, 'show'])->defaults('page', $page)->name($page);
        }

        Route::get('/produits/{detail}', [MeteorePageController::class, 'show'])
            ->where('detail', '[a-z0-9-]+')->defaults('page', 'produit')->name('produit');
        Route::get('/secteurs/{detail}', [MeteorePageController::class, 'show'])
            ->whereIn('detail', array_keys(MeteorePageController::SECTORS))->defaults('page', 'secteurs')->name('secteur');
        Route::get('/distributeurs/{detail}', [MeteorePageController::class, 'show'])
            ->where('detail', '[A-Za-z]{2}')->defaults('page', 'distributeurs')->name('distributeur');
        Route::get('/conseils/{detail}', [MeteorePageController::class, 'show'])
            ->where('detail', '[a-z0-9-]+')->defaults('page', 'article')->name('article');
    });
}

Route::get('/sitemap.xml', [MeteorePageController::class, 'sitemap'])->name('sitemap');
Route::post('/devis', QuoteRequestController::class)->middleware('throttle:10,1')->name('quotes.store');
Route::post('/demandes-commerciales', CommercialRequestController::class)->middleware('throttle:10,1')->name('commercial.store');
Route::post('/commandes', OrderRequestController::class)->middleware('throttle:10,1')->name('orders.store');
Route::post('/verification-produit', ProductVerificationController::class)->middleware('throttle:15,1')->name('products.verify');
