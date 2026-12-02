<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class MeteorePublicPagesTest extends TestCase
{
    use RefreshDatabase;

    public function test_it_exposes_product_details_and_localized_search_metadata(): void
    {
        $this->withoutVite();
        config(['app.url' => 'https://meteoreoil.test']);

        $this->get('/produits/10w40-hu0085?source=test')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->component('welcome')
                ->where('page', 'produit')
                ->where('productSlug', '10w40-hu0085')
                ->where('english', false)
                ->where('seo.canonical', 'https://meteoreoil.test/produits/10w40-hu0085')
                ->where('seo.en', 'https://meteoreoil.test/en/produits/10w40-hu0085'))
            ->assertSee('rel="canonical" href="https://meteoreoil.test/produits/10w40-hu0085"', false)
            ->assertSee('hreflang="en" href="https://meteoreoil.test/en/produits/10w40-hu0085"', false);

        $this->get('/en/produits/10w40-hu0085')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->where('english', true)
                ->where('seo.description', 'Engine oil for petrol, diesel and direct-injection diesel engines without exhaust aftertreatment.'))
            ->assertSee('<html lang="en">', false);

        $this->get('/produits/reference-inconnue')->assertNotFound();
    }

    public function test_the_sitemap_contains_only_indexable_pages_and_resolves_in_both_languages(): void
    {
        $this->withoutVite();
        config(['app.url' => 'https://meteoreoil.test']);

        $response = $this->get('/sitemap.xml')
            ->assertOk()
            ->assertHeader('Content-Type', 'application/xml; charset=UTF-8')
            ->assertSee('<loc>https://meteoreoil.test/produits/sae-40</loc>', false)
            ->assertSee('<loc>https://meteoreoil.test/en/produits/sae-40</loc>', false)
            ->assertSee('<loc>https://meteoreoil.test/en/trouver-mon-lubrifiant</loc>', false)
            ->assertSee('<loc>https://meteoreoil.test/distributeurs/FR</loc>', false)
            ->assertSee('<loc>https://meteoreoil.test/politique-de-confidentialite</loc>', false)
            ->assertSee('<loc>https://meteoreoil.test/en/politique-de-confidentialite</loc>', false)
            ->assertDontSee('/distributeurs/JP');

        preg_match_all('/<loc>([^<]+)<\/loc>/', (string) $response->getContent(), $urls);
        $this->assertNotEmpty($urls[1]);
        $this->assertSame($urls[1], array_values(array_unique($urls[1])));

        foreach ($urls[1] as $url) {
            $path = parse_url($url, PHP_URL_PATH);
            $this->get(is_string($path) ? $path : '/')
                ->assertOk()
                ->assertInertia(fn (Assert $page) => $page
                    ->where('seo.indexable', true)
                    ->where('seo.canonical', $url));
        }

        $this->get('/distributeurs/jp')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->where('market', 'JP')
                ->where('seo.indexable', false)
                ->where('seo.canonical', 'https://meteoreoil.test/distributeurs/JP'));

        $this->get('/distributeurs/ZZ')->assertNotFound();
    }

    public function test_it_counts_page_views_separately_by_language_and_skips_prefetches(): void
    {
        $this->withoutVite();

        $this->get('/services')->assertOk();
        $this->get('/services')->assertOk();
        $this->get('/en/services')->assertOk();
        $this->get('/en/services', ['Purpose' => 'prefetch'])->assertOk();

        $this->assertDatabaseHas('meteore_page_views', ['page' => 'services', 'locale' => 'fr', 'views' => 2]);
        $this->assertDatabaseHas('meteore_page_views', ['page' => 'services', 'locale' => 'en', 'views' => 1]);
    }
}
