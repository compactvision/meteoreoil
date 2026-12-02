<?php

use App\Http\Controllers\MeteorePageController;
use App\Support\MeteoreCatalog;
use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\DB;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

Artisan::command('meteore:issue-product-codes {product} {batch} {--count=1}', function () {
    $product = $this->argument('product');
    $batch = $this->argument('batch');
    $batch = is_string($batch) ? trim($batch) : '';
    $count = filter_var($this->option('count'), FILTER_VALIDATE_INT, ['options' => ['min_range' => 1, 'max_range' => 1000]]);

    if (! is_string($product) || MeteoreCatalog::product($product) === null || $batch === '' || mb_strlen($batch) > 100 || $count === false) {
        $this->error('Indiquez une référence du catalogue, un lot (100 caractères maximum) et un nombre de codes entre 1 et 1000.');

        return 1;
    }

    $codes = DB::transaction(function () use ($product, $batch, $count): array {
        $codes = [];
        for ($index = 0; $index < $count; $index++) {
            $code = strtoupper(bin2hex(random_bytes(16)));
            DB::table('meteore_product_codes')->insert([
                'hash' => hash('sha256', $code),
                'product_slug' => $product,
                'batch' => $batch,
                'created_at' => now(),
            ]);
            $codes[] = $code;
        }

        return $codes;
    });

    foreach ($codes as $code) {
        $this->line($code.' '.MeteorePageController::publicUrl('authenticite').'#code='.$code);
    }

    return 0;
})->purpose('Émettre des codes de traçabilité avec leur URL à encoder dans un QR');

Artisan::command('meteore:stats {--days=30}', function () {
    $days = filter_var($this->option('days'), FILTER_VALIDATE_INT, ['options' => ['min_range' => 1, 'max_range' => 366]]);
    if ($days === false) {
        $this->error('Indiquez un nombre de jours entre 1 et 366.');

        return 1;
    }

    $since = now()->startOfDay()->subDays($days - 1);
    $visits = DB::table('meteore_page_views')
        ->where('date', '>=', $since->toDateString())
        ->select('page', 'locale')
        ->selectRaw('SUM(views) as visits')
        ->groupBy('page', 'locale')
        ->orderByDesc('visits')
        ->get()
        ->map(fn (object $row): array => [$row->page, $row->locale, $row->visits]);
    $this->table(['Page', 'Langue', 'Consultations'], $visits);
    $this->table(['Indicateur', 'Total'], [
        ['Demandes de devis', DB::table('quote_requests')->where('created_at', '>=', $since)->count()],
        ['Demandes commerciales', DB::table('commercial_requests')->where('created_at', '>=', $since)->count()],
        ['Demandes de commande', DB::table('order_requests')->where('created_at', '>=', $since)->count()],
    ]);

    return 0;
})->purpose('Consulter les visites et demandes commerciales enregistrées');
