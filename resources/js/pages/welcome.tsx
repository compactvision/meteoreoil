import { Head, router, usePage } from '@inertiajs/react';
import { ArrowRight, Plus } from 'lucide-react';
import {
    useEffect,
    useLayoutEffect,
    useRef,
    useState,
    type CSSProperties,
} from 'react';
import { AdvicePage, AdviceSection } from '../meteore/advice';
import { ApplicationShowcase } from '../meteore/application-showcase';
import {
    englishFilters,
    filters,
    getProductBySlug,
    inFamily,
    productHref,
    products,
    type Product,
} from '../meteore/catalog';
import { CommercialInquiryForm } from '../meteore/commercial-inquiry';
import { BusinessPage } from '../meteore/commercial-pages';
import {
    AlloMoteur,
    Benefits,
    Footer,
    HomeSections,
    NewsSection,
    Presentation,
} from '../meteore/content';
import { Header } from '../meteore/header';
import { Hero } from '../meteore/hero';
import { localizedHref, type Page } from '../meteore/navigation';
import { PageLink } from '../meteore/page-link';
import {
    ContactPage,
    GuaranteePage,
    LegalPage,
    PageHero,
    TradePage,
} from '../meteore/pages';
import { LubricantFinder, ProductDetailPage } from '../meteore/product-detail';
import { PrivacyPage } from '../meteore/privacy';
import { ProductImages } from '../meteore/product-images';
import { Quote, useQuote } from '../meteore/quote';
import { useScrollReveal } from '../meteore/scroll-reveal';
import { ShopPage } from '../meteore/shop';
import { VerificationPage } from '../meteore/verification';

const categories = [
    [
        '/meteore/famille-vehicules-legers.webp',
        'Automobile',
        'Automotive',
        'Voitures et utilitaires',
        'Cars and vans',
    ],
    [
        '/meteore/application-heavy-duty.webp',
        'Poids lourds',
        'Heavy duty',
        'Transport et engins',
        'Transport and equipment',
    ],
    [
        '/meteore/famille-hydraulique.webp',
        'Hydraulique',
        'Hydraulics',
        'Circuits et équipements',
        'Systems and equipment',
    ],
    [
        '/meteore/famille-transmission.webp',
        'Transmission',
        'Transmission',
        'Boîtes, ponts et ATF',
        'Gearboxes, axles and ATF',
    ],
    [
        '/meteore/famille-adblue.webp',
        'AdBlue',
        'AdBlue',
        'Systèmes SCR',
        'SCR systems',
    ],
] as const;

function CatalogCard({
    product,
    english,
    onAdd,
}: {
    product: Product;
    english: boolean;
    onAdd: (product: Product) => void;
}) {
    return (
        <article className="product-card" data-reveal="rise">
            <ProductImages product={product} english={english} />
            <div className="product-type">
                <span className="eyebrow">
                    {english ? product.typeEn : product.type}
                </span>
                <span>{product.code}</span>
            </div>
            <h3>
                <PageLink href={productHref(product)}>{product.grade}</PageLink>
            </h3>
            <p className="eyebrow accent product-name">{product.name}</p>
            <p className="product-description">
                {english ? product.descriptionEn : product.description}
            </p>
            {!!product.standards.length && (
                <ul>
                    {product.standards.map((spec) => (
                        <li key={spec}>{spec}</li>
                    ))}
                </ul>
            )}
            <div className="product-volumes">
                {product.sizes.map((size) => (
                    <span key={size}>{size} L</span>
                ))}
            </div>
            <PageLink
                className="text-link card-detail-link"
                href={productHref(product)}
            >
                {english ? 'Product details' : 'Voir la fiche produit'}{' '}
                <ArrowRight size={15} aria-hidden />
            </PageLink>
            <button
                type="button"
                className="button product-button secondary"
                onClick={() => onAdd(product)}
            >
                <Plus size={16} aria-hidden />{' '}
                {english ? 'Add to quote' : 'Ajouter au devis'}
            </button>
        </article>
    );
}

function normalize(value: string) {
    return value
        .normalize('NFD')
        .replace(/\p{Diacritic}/gu, '')
        .toLowerCase();
}

function Catalog({
    english,
    params,
    onAdd,
}: {
    english: boolean;
    params: URLSearchParams;
    onAdd: (product: Product) => void;
}) {
    const requested = Number(params.get('famille'));
    const [category, setCategory] = useState(
        Number.isInteger(requested) &&
            requested > 0 &&
            requested < filters.length
            ? requested
            : 0,
    );
    const [query, setQuery] = useState(params.get('q') ?? '');
    const [showAll, setShowAll] = useState(false);
    const [level, setLevel] = useState(5);
    const search = normalize(query.trim());
    const results = products.filter(
        (product) =>
            (category === 0 || inFamily(product, category)) &&
            product.protection <= level &&
            normalize(
                [
                    product.grade,
                    product.name,
                    product.code,
                    product.type,
                    product.typeEn,
                    product.description,
                    product.descriptionEn,
                    ...product.specs,
                ].join(' '),
            ).includes(search),
    );
    const visibleProducts = showAll ? results : results.slice(0, 9);

    return (
        <section className="section-band shaded catalog-section" id="gamme">
            <div className="site-width">
                <div className="section-heading" data-reveal="heading">
                    <h2>
                        {english
                            ? 'Browse the product range'
                            : 'Explorez notre gamme de lubrifiants'}
                    </h2>
                    <PageLink
                        className="text-link"
                        href="/trouver-mon-lubrifiant"
                    >
                        {english
                            ? 'Find a lubricant'
                            : 'Trouver mon lubrifiant'}
                    </PageLink>
                </div>
                <div className="catalog-query-row">
                    <input
                        type="search"
                        aria-label={
                            english
                                ? 'Search the catalogue'
                                : 'Rechercher dans le catalogue'
                        }
                        placeholder={
                            english
                                ? 'Search a grade, standard or product'
                                : 'Rechercher une viscosité, une norme ou un produit'
                        }
                        value={query}
                        onChange={(event) => {
                            setQuery(event.target.value);
                            setShowAll(false);
                        }}
                    />
                    <span aria-live="polite">
                        {results.length}{' '}
                        {english
                            ? results.length === 1
                                ? 'product'
                                : 'products'
                            : results.length === 1
                              ? 'référence'
                              : 'références'}
                    </span>
                </div>
                <div
                    className="catalog-filters"
                    aria-label={
                        english
                            ? 'Product categories'
                            : 'Familles de lubrifiants'
                    }
                >
                    {(english ? englishFilters : filters).map(
                        (filter, index) => (
                            <button
                                type="button"
                                key={filter}
                                aria-pressed={category === index}
                                onClick={() => {
                                    setCategory(index);
                                    setShowAll(false);
                                }}
                            >
                                {filter}
                            </button>
                        ),
                    )}
                </div>
                <div className="protection">
                    <div>
                        <div className="protection-labels">
                            <span>
                                {english ? 'Eco-efficiency' : 'Éco-efficacité'}
                            </span>
                            <span>
                                {english
                                    ? 'Extreme protection'
                                    : 'Protection extrême'}
                            </span>
                        </div>
                        <input
                            type="range"
                            min="1"
                            max="5"
                            value={level}
                            style={
                                {
                                    '--protection-fill': `${(level - 1) * 25}%`,
                                } as CSSProperties
                            }
                            aria-label={
                                english
                                    ? 'Protection level'
                                    : 'Niveau de protection'
                            }
                            onChange={(event) => {
                                setLevel(Number(event.target.value));
                                setShowAll(false);
                            }}
                        />
                    </div>
                    <p>
                        <strong>{level}</strong>
                        <span>
                            {english
                                ? '/ 5 protection level'
                                : '/ 5 niveau de protection'}
                        </span>
                    </p>
                </div>
                {results.length ? (
                    <div className="product-grid" data-reveal-group>
                        {visibleProducts.map((product) => (
                            <CatalogCard
                                key={product.id}
                                product={product}
                                english={english}
                                onAdd={onAdd}
                            />
                        ))}
                    </div>
                ) : (
                    <p className="empty-results">
                        {english
                            ? 'No products match these filters.'
                            : 'Aucune référence ne correspond à ces filtres.'}
                    </p>
                )}
                {visibleProducts.length < results.length && (
                    <div className="catalog-more">
                        <button
                            className="button secondary"
                            type="button"
                            onClick={() => setShowAll(true)}
                        >
                            {english
                                ? `Show ${results.length - visibleProducts.length} more products`
                                : `Afficher les ${results.length - visibleProducts.length} autres références`}
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
}

function Home({ english }: { english: boolean }) {
    return (
        <main>
            <Hero english={english} />
            <ApplicationShowcase english={english} />
            <Benefits english={english} />
            <section
                className="site-width categories"
                id="gammes"
                aria-labelledby="usage-title"
            >
                <div className="section-heading" data-reveal="heading">
                    <h2 id="usage-title">
                        {english
                            ? 'Explore our lubricant ranges'
                            : 'Découvrez nos gammes de lubrifiants'}
                    </h2>
                    <PageLink className="text-link" href="/produits#gamme">
                        {english ? 'View all products' : 'Voir toute la gamme'}
                    </PageLink>
                </div>
                <div className="category-grid" data-reveal-group>
                    {categories.map(
                        ([image, fr, en, detailFr, detailEn], index) => (
                            <PageLink
                                key={image}
                                href={`/produits?famille=${index + 1}#gamme`}
                                className="category"
                                data-reveal="depth"
                            >
                                <span className="category-photo">
                                    <img src={image} alt="" loading="lazy" />
                                </span>
                                <span className="category-copy">
                                    <span className="category-title">
                                        {english ? en : fr}
                                    </span>
                                    <span className="category-detail">
                                        {english ? detailEn : detailFr}
                                    </span>
                                </span>
                                <ArrowRight
                                    className="category-arrow"
                                    size={17}
                                    aria-hidden
                                />
                            </PageLink>
                        ),
                    )}
                </div>
            </section>
            <LubricantFinder english={english} />
            <HomeSections english={english} />
            <AdviceSection english={english} preview />
            <NewsSection english={english} />
        </main>
    );
}

type Seo = {
    title: string;
    description: string;
    canonical: string;
    fr: string;
    en: string;
    indexable: boolean;
};
type WelcomeProps = {
    page: Page;
    english: boolean;
    seo: Seo;
    productSlug?: string;
    sector?: string;
    market?: string;
    article?: string;
    whatsappUrl?: string | null;
};

export default function Welcome({
    page,
    english,
    seo,
    productSlug,
    sector,
    market,
    article,
    whatsappUrl,
}: WelcomeProps) {
    const { url } = usePage();
    const viewedUrl = new URL(url, 'https://meteoreoil.com');
    const currentPath = viewedUrl.pathname.replace(/^\/en(?=\/|$)/, '') || '/';
    const params = viewedUrl.searchParams;
    const quote = useQuote();
    const site = useRef<HTMLDivElement>(null);
    const product = getProductBySlug(productSlug);

    useLayoutEffect(() => {
        document.documentElement.lang = english ? 'en' : 'fr';
    }, [english]);

    useEffect(() => {
        const id = location.hash.slice(1);
        if (id)
            document
                .getElementById(id)
                ?.scrollIntoView({ behavior: 'instant' });
    }, [url]);
    useScrollReveal(site, url);

    function handleSearch(value: string) {
        const query = value ? `?q=${encodeURIComponent(value)}` : '';
        router.get(localizedHref(`/produits${query}#gamme`, english));
    }

    function openQuote() {
        quote.setOpen(true);
    }

    return (
        <div className="premium-site" ref={site}>
            <Head title={seo.title}>
                <meta
                    head-key="description"
                    name="description"
                    content={seo.description}
                />
                <meta
                    head-key="robots"
                    name="robots"
                    content={seo.indexable ? 'index,follow' : 'noindex,follow'}
                />
                <link
                    head-key="canonical"
                    rel="canonical"
                    href={seo.canonical}
                />
                <link
                    head-key="alternate-fr"
                    rel="alternate"
                    hrefLang="fr"
                    href={seo.fr}
                />
                <link
                    head-key="alternate-en"
                    rel="alternate"
                    hrefLang="en"
                    href={seo.en}
                />
                <link
                    head-key="alternate-default"
                    rel="alternate"
                    hrefLang="x-default"
                    href={seo.fr}
                />
                <meta
                    head-key="og-site"
                    property="og:site_name"
                    content="MÉTÉORE"
                />
                <meta
                    head-key="og-title"
                    property="og:title"
                    content={seo.title}
                />
                <meta
                    head-key="og-description"
                    property="og:description"
                    content={seo.description}
                />
                <meta
                    head-key="og-url"
                    property="og:url"
                    content={seo.canonical}
                />
            </Head>
            <div className="scroll-progress" aria-hidden="true" />
            <Header
                key={url}
                english={english}
                currentPath={currentPath}
                onSearch={handleSearch}
            />
            {page === 'home' && <Home english={english} />}
            {page === 'actualites' && (
                <main>
                    <PageHero
                        title={english ? 'MÉTÉORE news' : 'Actualités MÉTÉORE'}
                        intro={
                            english
                                ? 'Products, services and developments across our international network.'
                                : 'Produits, services et développement du réseau international.'
                        }
                        image="/meteore/atelier.webp"
                    />
                    <NewsSection english={english} dedicated />
                    <AdviceSection english={english} preview />
                </main>
            )}
            {page === 'garantie' && <GuaranteePage english={english} />}
            {page === 'contact' && (
                <ContactPage
                    english={english}
                    whatsappUrl={whatsappUrl}
                    inquiry={
                        <CommercialInquiryForm
                            key={url}
                            english={english}
                            subject={params.get('subject') ?? undefined}
                            message={params.get('message') ?? undefined}
                            country={params.get('pays') ?? undefined}
                        />
                    }
                />
            )}
            {page === 'presentation' && <Presentation english={english} />}
            {page === 'produits' && (
                <main>
                    <PageHero
                        title={
                            english
                                ? 'MÉTÉORE products'
                                : 'Nos produits MÉTÉORE'
                        }
                        intro={
                            english
                                ? 'Engine oils, hydraulic fluids, transmission oils and AdBlue. Browse the available grades and packaging.'
                                : 'Huiles moteur, fluides hydrauliques, huiles de transmission et AdBlue. Explorez les références et leurs conditionnements.'
                        }
                        image="/meteore/famille-vehicules-legers.webp"
                    >
                        <a className="button primary" href="#gamme">
                            {english
                                ? 'Explore the catalogue'
                                : 'Explorer le catalogue'}
                        </a>
                        <PageLink
                            className="button page-masthead-secondary"
                            href="/trouver-mon-lubrifiant"
                        >
                            {english
                                ? 'Find a lubricant'
                                : 'Trouver mon lubrifiant'}
                        </PageLink>
                    </PageHero>
                    <Catalog
                        key={url}
                        english={english}
                        params={params}
                        onAdd={quote.add}
                    />
                </main>
            )}
            {page === 'produit' && product && (
                <ProductDetailPage
                    key={product.slug}
                    product={product}
                    english={english}
                    onAdd={quote.add}
                />
            )}
            {page === 'trouver-mon-lubrifiant' && (
                <main>
                    <LubricantFinder english={english} headingLevel={1} />
                </main>
            )}
            {page === 'allo-moteur' && <AlloMoteur english={english} />}
            {(page === 'services' ||
                page === 'secteurs' ||
                page === 'distributeurs' ||
                page === 'devenir-distributeur') && (
                <BusinessPage
                    key={url}
                    page={page}
                    english={english}
                    sector={sector}
                    market={market}
                />
            )}
            {page === 'boutique' && (
                <ShopPage
                    english={english}
                    onQuote={openQuote}
                    whatsappUrl={whatsappUrl}
                />
            )}
            {(page === 'conseils' || page === 'article') && (
                <AdvicePage key={url} english={english} article={article} />
            )}
            {page === 'professionnels' && (
                <TradePage english={english} onQuote={openQuote} />
            )}
            {page === 'authenticite' && <VerificationPage english={english} />}
            {page === 'mentions-legales' && <LegalPage english={english} />}
            {page === 'politique-de-confidentialite' && (
                <PrivacyPage english={english} />
            )}
            <Footer english={english} whatsappUrl={whatsappUrl} />
            {[
                'home',
                'produits',
                'produit',
                'boutique',
                'professionnels',
            ].includes(page) && (
                <Quote
                    {...quote}
                    english={english}
                    hideTrigger={page === 'boutique'}
                />
            )}
        </div>
    );
}
