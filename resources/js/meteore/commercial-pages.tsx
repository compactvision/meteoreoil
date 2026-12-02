import {
    ArrowLeft,
    ArrowRight,
    Globe2,
    Mail,
    MapPin,
    Package,
    Phone,
    Store,
} from 'lucide-react';
import { useState } from 'react';
import { productHref, products } from './catalog';
import { familyLabel, findSector, sectors, services } from './commercial-data';
import { CommercialInquiryForm } from './commercial-inquiry';
import {
    exportEmail,
    getCountries,
    getCountryName,
    marketDirectory,
    type MarketStatus,
    phoneHref,
} from './markets';
import { PageLink } from './page-link';
import { PageHero } from './pages';

type BusinessPageId =
    | 'services'
    | 'secteurs'
    | 'distributeurs'
    | 'devenir-distributeur';
type BusinessPageProps = {
    page: BusinessPageId;
    english: boolean;
    sector?: string;
    market?: string;
};

const businessCopy = {
    services: {
        fr: {
            title: 'Nos services',
            description:
                'Entretien, assistance technique et approvisionnement pour les automobilistes, les ateliers et les entreprises.',
        },
        en: {
            title: 'Our services',
            description:
                'Maintenance, technical support and supply for drivers, workshops and businesses.',
        },
    },
    secteurs: {
        fr: {
            title: 'Nos secteurs d’activité',
            description:
                'Des solutions de lubrification pour les véhicules, les flottes et les équipements professionnels.',
        },
        en: {
            title: 'Industries we serve',
            description:
                'Lubrication solutions for vehicles, fleets and professional equipment.',
        },
    },
    distributeurs: {
        fr: {
            title: 'Notre réseau international',
            description:
                'Sélectionnez votre marché pour trouver le bon contact et connaître vos options de livraison ou de retrait.',
        },
        en: {
            title: 'Our international network',
            description:
                'Select your market to find the right sales contact and ask about delivery or collection.',
        },
    },
    'devenir-distributeur': {
        fr: {
            title: 'Devenez partenaire MÉTÉORE',
            description:
                'Distribuez les lubrifiants MÉTÉORE et développez la marque dans votre marché.',
        },
        en: {
            title: 'Become a MÉTÉORE partner',
            description:
                'Distribute MÉTÉORE lubricants and help grow the brand in your market.',
        },
    },
};

function localizedCopy(page: BusinessPageId, english: boolean) {
    return businessCopy[page][english ? 'en' : 'fr'];
}

const marketStatuses: Record<MarketStatus, [french: string, english: string]> =
    {
        active: ['Commercialisation confirmée', 'Active market'],
        launching: ['Lancement en cours', 'Launch in progress'],
        seeking_partners: [
            'Recherche de distributeurs',
            'Seeking distributors',
        ],
    };

function CommercialContactLinks({
    emails = [],
    phone,
}: {
    emails?: string[];
    phone?: string;
}) {
    if (!emails.length && !phone) return null;
    return (
        <div className="commercial-contact-links">
            {emails.map((email) => (
                <a key={email} href={`mailto:${email}`}>
                    <Mail size={16} aria-hidden /> {email}
                </a>
            ))}
            {phone && (
                <a href={phoneHref(phone)}>
                    <Phone size={16} aria-hidden /> {phone}
                </a>
            )}
        </div>
    );
}

function contactHref(subject: string, market?: string) {
    const query = new URLSearchParams({ subject });
    if (market) query.set('pays', market);
    return `/contact?${query.toString()}#demande`;
}

function ServicesPage({ english }: { english: boolean }) {
    const copy = localizedCopy('services', english);
    const language = english ? 1 : 0;
    const [subject, setSubject] = useState<string>();

    return (
        <main>
            <PageHero
                title={copy.title}
                intro={copy.description}
                image="/meteore/atelier.webp"
            >
                <a className="button primary" href="#prestations">
                    {english
                        ? 'Explore our services'
                        : 'Découvrir les prestations'}
                </a>
            </PageHero>
            <section className="section-band" id="prestations">
                <div className="site-width">
                    <div className="commercial-grid" data-reveal-group>
                        {services.map(
                            ({ icon: Icon, name, description, action }) => (
                                <article
                                    className="commercial-card"
                                    key={name[0]}
                                    data-reveal="rise"
                                >
                                    <span className="commercial-card-icon">
                                        <Icon size={22} aria-hidden />
                                    </span>
                                    <h2>{name[language]}</h2>
                                    <p>{description[language]}</p>
                                    <a
                                        className="text-link"
                                        href="#demande-service"
                                        aria-label={`${action[language]} · ${name[language]}`}
                                        onClick={() =>
                                            setSubject(
                                                `${action[language]} — ${name[language]}`,
                                            )
                                        }
                                    >
                                        {action[language]}{' '}
                                        <ArrowRight size={16} aria-hidden />
                                    </a>
                                </article>
                            ),
                        )}
                    </div>
                </div>
            </section>
            <section className="section-band shaded" id="demande-service">
                <div className="site-width commercial-form-layout">
                    <div>
                        <h2>
                            {english
                                ? 'Tell us what you need'
                                : 'Parlons de votre besoin'}
                        </h2>
                        <p>
                            {english
                                ? 'Tell us about your vehicle, equipment or fleet and where you operate. Our team will confirm which services are available.'
                                : 'Précisez le véhicule, l’équipement ou la flotte concernés et votre lieu d’activité. L’équipe vous indiquera les prestations disponibles.'}
                        </p>
                    </div>
                    <CommercialInquiryForm
                        english={english}
                        kind="service"
                        subject={subject}
                    />
                </div>
            </section>
        </main>
    );
}

function SectorList({ english }: { english: boolean }) {
    const language = english ? 1 : 0;
    const copy = localizedCopy('secteurs', english);
    return (
        <main>
            <PageHero
                title={copy.title}
                intro={copy.description}
                image="/meteore/application-industriel.webp"
            >
                <a className="button primary" href="#activites">
                    {english ? 'Explore industries' : 'Explorer les secteurs'}
                </a>
            </PageHero>
            <section className="section-band" id="activites">
                <div className="site-width">
                    <div className="commercial-grid" data-reveal-group>
                        {Object.entries(sectors).map(
                            ([id, { icon: Icon, name, challenge }]) => (
                                <article
                                    className="commercial-card"
                                    key={id}
                                    data-reveal="rise"
                                >
                                    <span className="commercial-card-icon">
                                        <Icon size={22} aria-hidden />
                                    </span>
                                    <h2>{name[language]}</h2>
                                    <p>{challenge[language]}</p>
                                    <PageLink
                                        className="text-link"
                                        href={`/secteurs/${id}`}
                                    >
                                        {english
                                            ? `Solutions for ${name[language].toLowerCase()}`
                                            : `Solutions · ${name[language]}`}{' '}
                                        <ArrowRight size={16} aria-hidden />
                                    </PageLink>
                                </article>
                            ),
                        )}
                    </div>
                </div>
            </section>
        </main>
    );
}

function SectorPage({ english, id }: { english: boolean; id?: string }) {
    const sector = findSector(id);
    if (!sector) return <SectorList english={english} />;

    const language = english ? 1 : 0;
    const title = sector.name[language];
    const inquiry = contactHref(title);
    return (
        <main>
            <PageHero
                title={title}
                intro={sector.challenge[language]}
                image={sector.image}
            >
                <PageLink className="button primary" href={inquiry}>
                    {english ? 'Talk to sales' : 'Contacter un commercial'}
                </PageLink>
                <PageLink
                    className="button page-masthead-secondary"
                    href="/secteurs"
                >
                    <ArrowLeft size={16} aria-hidden />{' '}
                    {english ? 'All industries' : 'Tous les secteurs'}
                </PageLink>
            </PageHero>
            <section className="section-band">
                <div className="site-width commercial-form-layout">
                    <div>
                        <h2>
                            {english
                                ? 'Lubrication solutions'
                                : 'Solutions de lubrification'}
                        </h2>
                        <p>{sector.approach[language]}</p>
                    </div>
                    <div className="commercial-card commercial-family-card">
                        <span className="commercial-card-icon">
                            <Package size={22} aria-hidden />
                        </span>
                        <h3>
                            {english
                                ? 'Product families to explore'
                                : 'Familles de produits à explorer'}
                        </h3>
                        {sector.families.length ? (
                            <ul className="commercial-link-list">
                                {sector.families.map((family) => (
                                    <li key={family}>
                                        <PageLink
                                            className="text-link"
                                            href={`/produits?famille=${family}#gamme`}
                                        >
                                            {familyLabel(family, english)}{' '}
                                            <ArrowRight size={16} aria-hidden />
                                        </PageLink>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <PageLink className="text-link" href={inquiry}>
                                {english
                                    ? 'Ask about marine products'
                                    : 'Vérifier les références maritimes'}{' '}
                                <ArrowRight size={16} aria-hidden />
                            </PageLink>
                        )}
                    </div>
                </div>
            </section>
        </main>
    );
}

function MarketSelector({
    market,
    english,
}: {
    market: string;
    english: boolean;
}) {
    const [selection, setSelection] = useState(market);
    const action = (
        <>
            {english ? 'View contacts' : 'Voir les contacts'}{' '}
            <ArrowRight size={16} aria-hidden />
        </>
    );
    return (
        <div className="commercial-market-selector">
            <label>
                <span>
                    {english ? 'Country or territory' : 'Pays ou territoire'}
                </span>
                <select
                    value={selection}
                    onChange={(event) => setSelection(event.target.value)}
                >
                    <option value="">
                        {english ? 'Select a market' : 'Sélectionner un marché'}
                    </option>
                    {getCountries(english).map(({ code, name }) => (
                        <option key={code} value={code}>
                            {name}
                        </option>
                    ))}
                </select>
            </label>
            {selection || market ? (
                <PageLink
                    className="button primary"
                    href={
                        selection
                            ? `/distributeurs/${selection}#recherche-marche`
                            : '/distributeurs#recherche-marche'
                    }
                >
                    {action}
                </PageLink>
            ) : (
                <button className="button primary" type="button" disabled>
                    {action}
                </button>
            )}
        </div>
    );
}

function DistributorPage({
    english,
    requestedMarket,
}: {
    english: boolean;
    requestedMarket?: string;
}) {
    const market = requestedMarket?.toUpperCase() ?? '';
    const country = getCountryName(market, english);
    const copy = localizedCopy('distributeurs', english);
    const profile = country ? marketDirectory[market] : undefined;
    const local = Boolean(
        profile?.city ||
        profile?.address ||
        profile?.emails?.length ||
        profile?.phone,
    );
    const statusKey = profile?.status;
    const status =
        statusKey && Object.hasOwn(marketStatuses, statusKey)
            ? marketStatuses[statusKey as MarketStatus]
            : undefined;
    const marketProducts = products.filter(({ id }) =>
        profile?.productIds?.includes(id),
    );
    const pointsOfSale = profile?.pointsOfSale ?? [];
    const inquiry = contactHref(
        english ? 'Products and points of sale' : 'Produits et points de vente',
        country ? market : undefined,
    );
    const partnerHref = country
        ? `/devenir-distributeur?pays=${market}#candidature`
        : '/devenir-distributeur#candidature';
    return (
        <main>
            <PageHero
                label={country ? copy.title : undefined}
                title={country ?? copy.title}
                intro={
                    country
                        ? english
                            ? 'Find sales contacts, ask about product availability and explore distribution opportunities.'
                            : 'Trouvez un contact commercial, vérifiez la disponibilité des produits et explorez les possibilités de distribution.'
                        : copy.description
                }
            >
                <a className="button primary" href="#recherche-marche">
                    {english ? 'Find my market' : 'Trouver mon marché'}
                </a>
                <PageLink
                    className="button page-masthead-secondary"
                    href={partnerHref}
                >
                    {english ? 'Become a distributor' : 'Devenir distributeur'}
                </PageLink>
            </PageHero>
            <section className="section-band" id="recherche-marche">
                <div className="site-width">
                    <div className="commercial-market-heading">
                        <div>
                            <h2>
                                {country
                                    ? english
                                        ? `Sales contacts · ${country}`
                                        : `Contacts commerciaux · ${country}`
                                    : english
                                      ? 'Find a sales contact'
                                      : 'Trouvez votre contact commercial'}
                            </h2>
                            {country && (
                                <p>
                                    {status?.[english ? 1 : 0] ??
                                        (local
                                            ? english
                                                ? 'Published local sales contact'
                                                : 'Contact commercial local publié'
                                            : english
                                              ? 'International enquiries and distributor applications'
                                              : 'Demandes internationales et candidatures de distributeurs')}
                                </p>
                            )}
                        </div>
                        <MarketSelector
                            key={country ? market : ''}
                            market={country ? market : ''}
                            english={english}
                        />
                    </div>
                    <div className="commercial-grid" data-reveal-group>
                        <article className="commercial-card" data-reveal="rise">
                            <span className="commercial-card-icon">
                                {local ? (
                                    <MapPin size={22} aria-hidden />
                                ) : (
                                    <Globe2 size={22} aria-hidden />
                                )}
                            </span>
                            <h3>
                                {local
                                    ? profile?.city
                                        ? `OBCITO Énergies · ${profile.city}`
                                        : 'OBCITO Énergies'
                                    : english
                                      ? 'International sales team'
                                      : 'Équipe commerciale export'}
                            </h3>
                            <p>
                                {profile?.address ??
                                    (local
                                        ? english
                                            ? 'Contact the local sales team for your market.'
                                            : 'Échangez avec le contact commercial de votre marché.'
                                        : english
                                          ? 'Our export team can check distribution and delivery options for your market.'
                                          : 'L’équipe export vérifie les possibilités de distribution et de livraison pour votre marché.')}
                            </p>
                            <CommercialContactLinks
                                emails={
                                    profile?.emails?.length
                                        ? profile.emails
                                        : [exportEmail]
                                }
                                phone={profile?.phone}
                            />
                        </article>
                        <article className="commercial-card" data-reveal="rise">
                            <span className="commercial-card-icon">
                                <Package size={22} aria-hidden />
                            </span>
                            <h3>
                                {english
                                    ? 'Local availability'
                                    : 'Disponibilité des produits'}
                            </h3>
                            {marketProducts.length ? (
                                <>
                                    <p>
                                        {english
                                            ? 'Products listed in this market. Ask your sales contact about stock, pack sizes and prices.'
                                            : 'Références proposées sur ce marché. Contactez l’équipe commerciale pour connaître les stocks, les formats et les prix.'}
                                    </p>
                                    <ul className="commercial-link-list">
                                        {marketProducts.map((product) => (
                                            <li key={product.id}>
                                                <PageLink
                                                    className="text-link"
                                                    href={productHref(product)}
                                                >
                                                    {product.name} ·{' '}
                                                    {product.code ??
                                                        (english
                                                            ? product.typeEn
                                                            : product.type)}
                                                </PageLink>
                                            </li>
                                        ))}
                                    </ul>
                                </>
                            ) : (
                                <p>
                                    {english
                                        ? 'Browse the MÉTÉORE range. Your sales contact will confirm products, pack sizes, prices and lead times for your market.'
                                        : 'Consultez la gamme MÉTÉORE. L’équipe commerciale confirme les références, les formats, les prix et les délais pour votre marché.'}
                                </p>
                            )}
                            <PageLink
                                className="text-link"
                                href={
                                    country
                                        ? `/boutique?pays=${market}`
                                        : '/boutique'
                                }
                            >
                                {english
                                    ? 'Browse products and place a request'
                                    : 'Choisir des produits et passer une demande'}{' '}
                                <ArrowRight size={16} aria-hidden />
                            </PageLink>
                        </article>
                        <article className="commercial-card" data-reveal="rise">
                            <span className="commercial-card-icon">
                                <Store size={22} aria-hidden />
                            </span>
                            <h3>
                                {english
                                    ? 'Points of sale and collection'
                                    : 'Points de vente et retrait'}
                            </h3>
                            {pointsOfSale.length ? (
                                <ul className="commercial-link-list">
                                    {pointsOfSale.map(
                                        ({ name, address, emails, phone }) => (
                                            <li key={`${name}:${address}`}>
                                                <strong>{name}</strong>
                                                <p>{address}</p>
                                                <CommercialContactLinks
                                                    emails={emails}
                                                    phone={phone}
                                                />
                                            </li>
                                        ),
                                    )}
                                </ul>
                            ) : (
                                <p>
                                    {english
                                        ? 'Share your city and the products you need. We’ll check where you can buy or collect them.'
                                        : 'Indiquez votre ville et les références recherchées pour identifier les options de vente ou de retrait.'}
                                </p>
                            )}
                            <PageLink className="text-link" href={inquiry}>
                                {pointsOfSale.length
                                    ? english
                                        ? 'Ask about collection'
                                        : 'Se renseigner sur le retrait'
                                    : english
                                      ? 'Find a point of sale'
                                      : 'Rechercher un point de vente'}{' '}
                                <ArrowRight size={16} aria-hidden />
                            </PageLink>
                        </article>
                    </div>
                </div>
            </section>
        </main>
    );
}

function PartnershipPage({
    english,
    country,
}: {
    english: boolean;
    country?: string;
}) {
    const copy = localizedCopy('devenir-distributeur', english);
    return (
        <main>
            <PageHero
                title={copy.title}
                intro={copy.description}
                image="/meteore/conditionnement-poster.webp"
            >
                <a className="button primary" href="#candidature">
                    {english ? 'Join our network' : 'Rejoindre notre réseau'}
                </a>
                <PageLink
                    className="button page-masthead-secondary"
                    href="/distributeurs"
                >
                    {english ? 'Explore our network' : 'Découvrir notre réseau'}
                </PageLink>
            </PageHero>
            <section className="section-band shaded" id="candidature">
                <div className="site-width commercial-form-layout">
                    <div>
                        <h2>
                            {english
                                ? 'Tell us about your distribution business'
                                : 'Présentez votre projet de distribution'}
                        </h2>
                        <p>
                            {english
                                ? 'Tell us which territory you want to cover, who your customers are and how you store and deliver products.'
                                : 'Précisez le territoire que vous souhaitez couvrir, les clients que vous servez et vos moyens de stockage et de livraison.'}
                        </p>
                        <ul className="commercial-partner-list">
                            <li>
                                {english
                                    ? 'Trade terms and bulk supply'
                                    : 'Conditions professionnelles et approvisionnement en volume'}
                            </li>
                            <li>
                                {english
                                    ? 'Technical training and product resources'
                                    : 'Formation technique et documentation produits'}
                            </li>
                            <li>
                                {english
                                    ? 'Marketing resources and sales support'
                                    : 'Supports marketing et accompagnement commercial'}
                            </li>
                        </ul>
                        <p>
                            {english
                                ? 'We review each application to define the territory, commercial terms and support suited to the partnership.'
                                : 'Chaque candidature permet d’étudier le territoire, les conditions commerciales et l’accompagnement adaptés au partenariat.'}
                        </p>
                    </div>
                    <CommercialInquiryForm
                        english={english}
                        kind="partnership"
                        country={country}
                    />
                </div>
            </section>
        </main>
    );
}

export function BusinessPage({
    page,
    english,
    sector,
    market,
}: BusinessPageProps) {
    switch (page) {
        case 'services':
            return <ServicesPage english={english} />;
        case 'secteurs':
            return <SectorPage english={english} id={sector} />;
        case 'distributeurs':
            return (
                <DistributorPage english={english} requestedMarket={market} />
            );
        case 'devenir-distributeur':
            return <PartnershipPage english={english} country={market} />;
    }
}
