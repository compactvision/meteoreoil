<?php

namespace App\Http\Controllers;

use App\Support\MeteoreCatalog;
use App\Support\MeteoreMarkets;
use Illuminate\Database\QueryException;
use Illuminate\Http\Request;
use Illuminate\Http\Response as HttpResponse;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class MeteorePageController extends Controller
{
    public const PAGES = [
        'home' => ['', 'La performance au service de vos moteurs', 'Performance for every engine', 'Lubrifiants et fluides MÉTÉORE pour véhicules, flottes et équipements industriels partout dans le monde.', 'MÉTÉORE lubricants and fluids for vehicles, fleets and industrial equipment around the world.'],
        'presentation' => ['presentation', 'Qui sommes-nous ?', 'About us', 'Découvrez MÉTÉORE, la marque de lubrifiants d’OBCITO Énergies, son approche et son réseau international.', 'Meet MÉTÉORE, the lubricant brand of OBCITO Énergies, and explore our approach and international network.'],
        'produits' => ['produits', 'Nos produits', 'Products', 'Catalogue MÉTÉORE, fiches produits et conditionnements des huiles moteur, transmissions, fluides hydrauliques et AdBlue.', 'MÉTÉORE engine oils, transmission and hydraulic fluids, and AdBlue. Browse specifications and packaging.'],
        'services' => ['services', 'Nos services', 'Services', 'Vidange, maintenance de flottes, analyse des huiles, assistance, approvisionnement et formation technique.', 'Oil changes, fleet maintenance, oil analysis, technical support, supply and training.'],
        'secteurs' => ['secteurs', 'Nos secteurs d’activité', 'Industries', 'Solutions de lubrification pour l’automobile, le transport, les mines, le BTP et les équipements industriels.', 'Lubrication solutions for vehicles, transport, mining, construction and industrial equipment.'],
        'distributeurs' => ['distributeurs', 'Nos distributeurs', 'Distributors', 'Identifiez le contact commercial MÉTÉORE et les options de disponibilité par pays.', 'Find MÉTÉORE sales contacts and availability by country.'],
        'devenir-distributeur' => ['devenir-distributeur', 'Devenir distributeur', 'Become a distributor', 'Présentez votre entreprise et rejoignez le réseau de distribution international MÉTÉORE.', 'Tell us about your company and apply to join the MÉTÉORE international distribution network.'],
        'boutique' => ['boutique', 'Acheter en ligne', 'Shop online', 'Préparez une demande de commande MÉTÉORE dans votre devise et choisissez votre mode de remise.', 'Prepare a MÉTÉORE order request in your currency and choose delivery or pickup.'],
        'trouver-mon-lubrifiant' => ['trouver-mon-lubrifiant', 'Trouver mon lubrifiant', 'Find my lubricant', 'Recherchez dans la gamme MÉTÉORE par véhicule, équipement, viscosité et spécification.', 'Search the MÉTÉORE range by vehicle, equipment, viscosity and specification.'],
        'actualites' => ['actualites', 'Actualités', 'News', 'Les actualités, produits et développements du réseau international MÉTÉORE.', 'News, products and developments from the international MÉTÉORE network.'],
        'conseils' => ['conseils', 'Conseils et expertise', 'Advice and expertise', 'Guides de choix des lubrifiants et d’entretien pour véhicules, flottes et équipements.', 'Guides to lubricant selection and maintenance for vehicles, fleets and equipment.'],
        'garantie' => ['garantie', 'Garantie Protect Moteur', 'Protect Moteur warranty', 'Découvrez le forfait d’entretien MÉTÉORE Protect Moteur et renseignez-vous sur sa disponibilité.', 'Discover the MÉTÉORE Protect Moteur maintenance package and ask about availability.'],
        'contact' => ['contact', 'Contact', 'Contact', 'Contactez MÉTÉORE au sujet d’un produit, d’une prestation, d’une commande ou de l’exportation.', 'Contact MÉTÉORE about products, services, orders or export enquiries.'],
        'allo-moteur' => ['allo-moteur', 'Allo Moteur', 'Allo Moteur', 'Parlez à l’équipe MÉTÉORE pour vos questions de lubrification et d’entretien moteur.', 'Talk to the MÉTÉORE team about lubrication and engine maintenance.'],
        'professionnels' => ['professionnels', 'Espace professionnel', 'Trade customers', 'Devis, achats en volume, contrats d’approvisionnement et services aux professionnels.', 'Quotes, bulk orders, recurring supply and services for trade customers.'],
        'authenticite' => ['authenticite', 'Vérifier un produit', 'Verify a product', 'Vérifiez un code de traçabilité MÉTÉORE ou contactez notre équipe au sujet d’un lot.', 'Check a MÉTÉORE traceability code or contact our team about a batch.'],
        'mentions-legales' => ['mentions-legales', 'Mentions légales', 'Legal notice', 'Informations sur l’éditeur du site MÉTÉORE et les demandes transmises en ligne.', 'Information about the MÉTÉORE website publisher and online enquiries.'],
        'politique-de-confidentialite' => ['politique-de-confidentialite', 'Politique de confidentialité', 'Privacy policy', 'Découvrez comment MÉTÉORE traite vos données personnelles, utilise le stockage du navigateur et répond à vos demandes.', 'Learn how MÉTÉORE handles personal data, uses browser storage and responds to your requests.'],
    ];

    public const SECTORS = [
        'automobile' => ['Automobile', 'Automotive'],
        'transport-logistique' => ['Transport et logistique', 'Transport and logistics'],
        'mines-carrieres' => ['Mines et carrières', 'Mining and quarrying'],
        'btp' => ['BTP', 'Construction'],
        'industries' => ['Industries', 'Manufacturing'],
        'agriculture' => ['Agriculture', 'Agriculture'],
        'maritime' => ['Maritime', 'Marine'],
        'energie' => ['Énergie', 'Energy'],
        'garages-ateliers' => ['Garages et ateliers', 'Garages and workshops'],
    ];

    private const PRODUCT_FAMILIES = [
        1 => ['Véhicules légers', 'Passenger cars'],
        2 => ['Poids lourds', 'Heavy duty'],
        3 => ['Hydraulique', 'Hydraulics'],
        4 => ['Transmission', 'Transmission'],
        5 => ['AdBlue', 'AdBlue'],
    ];

    public function show(Request $request): Response
    {
        $page = (string) $request->route('page');
        $english = $request->is('en', 'en/*');
        $language = $english ? 'en' : 'fr';
        $path = $request->decodedPath();
        $path = $english ? ltrim(substr($path, 2), '/') : ($path === '/' ? '' : $path);
        $detail = (string) $request->route('detail', '');
        $props = ['page' => $page, 'english' => $english];
        $indexable = true;
        $title = '';
        $description = '';

        if (isset(self::PAGES[$page])) {
            [, $fr, $en, $descriptionFr, $descriptionEn] = self::PAGES[$page];
            $title = $english ? $en : $fr;
            $description = $english ? $descriptionEn : $descriptionFr;
        }

        switch ($page) {
            case 'produit':
                $product = MeteoreCatalog::product($detail);
                abort_if($product === null, 404);
                $props['productSlug'] = $detail;
                $family = self::PRODUCT_FAMILIES[$product['category']][$english ? 1 : 0];
                $title = $product['grade'].' · '.$family;
                if (isset($product['code'])) {
                    $title .= ' · '.$product['code'];
                }
                $description = $english ? $product['descriptionEn'] : $product['description'];
                break;
            case 'secteurs':
                if ($detail === '') {
                    break;
                }
                abort_unless(isset(self::SECTORS[$detail]), 404);
                $props['sector'] = $detail;
                $title = self::SECTORS[$detail][$english ? 1 : 0];
                $description = $english ? "Explore MÉTÉORE lubricants and services for {$title}." : "Découvrez les lubrifiants et les services MÉTÉORE pour ce secteur : {$title}.";
                break;
            case 'distributeurs':
                if ($detail === '') {
                    break;
                }
                $detail = strtoupper($detail);
                if (! in_array($detail, MeteoreMarkets::countryCodes(), true)) {
                    abort(404);
                }
                $props['market'] = $detail;
                $indexable = isset(MeteoreMarkets::contacts()[$detail]);
                $country = match (true) {
                    $detail === 'CD' => $english ? 'DR Congo' : 'RD Congo',
                    class_exists(\Locale::class) => \Locale::getDisplayRegion('und_'.$detail, $language) ?: $detail,
                    default => $detail,
                };
                $path = "distributeurs/{$detail}";
                $title .= " · {$country}";
                $description = $english ? "MÉTÉORE sales and availability information for {$country}." : "Contacts commerciaux et disponibilité des produits MÉTÉORE pour ce marché : {$country}.";
                break;
            case 'devenir-distributeur':
                $market = $request->query('pays');
                $props['market'] = is_string($market) ? $market : null;
                break;
            case 'article':
                $article = collect(self::articles())->firstWhere('slug', $detail);
                abort_if($article === null, 404);
                $props['article'] = $detail;
                $title = $article[$language]['title'];
                $description = $article[$language]['intro'];
                break;
        }

        $frUrl = self::publicUrl($path);
        $enUrl = self::publicUrl($path, true);
        $seo = [
            'title' => $title.' | MÉTÉORE',
            'description' => $description,
            'canonical' => $english ? $enUrl : $frUrl,
            'fr' => $frUrl,
            'en' => $enUrl,
            'indexable' => $indexable,
        ];

        $props['whatsappUrl'] = MeteoreMarkets::whatsappUrl((string) config('services.meteore.whatsapp'));
        $this->recordVisit($request, $page, $language);

        return Inertia::render('welcome', $props + ['seo' => $seo])->withViewData('seo', $seo);
    }

    public function sitemap(): HttpResponse
    {
        $paths = array_map(fn ($page) => $page[0], self::PAGES);
        foreach (MeteoreCatalog::products() as $product) {
            $paths[] = 'produits/'.$product['slug'];
        }
        foreach (self::articles() as $article) {
            $paths[] = 'conseils/'.$article['slug'];
        }
        foreach (array_keys(self::SECTORS) as $sector) {
            $paths[] = 'secteurs/'.$sector;
        }
        foreach (array_keys(MeteoreMarkets::contacts()) as $country) {
            $paths[] = 'distributeurs/'.$country;
        }

        $urls = [];
        foreach ($paths as $path) {
            $urls[] = self::publicUrl($path);
            $urls[] = self::publicUrl($path, true);
        }

        return response()->view('meteore-sitemap', ['urls' => $urls], headers: ['Content-Type' => 'application/xml; charset=UTF-8']);
    }

    public static function publicUrl(string $path, bool $english = false): string
    {
        $base = rtrim((string) config('app.url'), '/');

        return $base.($english ? '/en' : '').($path === '' ? ($english ? '' : '/') : '/'.$path);
    }

    /** @return list<array{slug: string, fr: array{title: string, intro: string}, en: array{title: string, intro: string}}> */
    private static function articles(): array
    {
        return json_decode((string) file_get_contents(resource_path('data/meteore-advice.json')), true, flags: JSON_THROW_ON_ERROR);
    }

    private function recordVisit(Request $request, string $page, string $language): void
    {
        $purpose = (string) $request->header('Purpose').' '.(string) $request->header('Sec-Purpose');
        if (! $request->isMethod('GET') || str_contains($purpose, 'prefetch') || $request->header('X-Inertia-Partial-Component')) {
            return;
        }

        try {
            DB::table('meteore_page_views')->upsert(
                ['date' => now()->toDateString(), 'page' => $page, 'locale' => $language, 'views' => 1],
                ['date', 'page', 'locale'],
                ['views' => DB::raw('meteore_page_views.views + 1')],
            );
        } catch (QueryException $exception) {
            report($exception);
        }
    }
}
