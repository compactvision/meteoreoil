import {
    ArrowRight,
    Droplets,
    Earth,
    Flame,
    Fuel,
    Gauge,
    Mail,
    Phone,
    ShieldCheck,
    Wrench,
} from 'lucide-react';
import { congoOffice, internationalOffice, phoneHref } from './markets';
import { navigation, presentationLinks } from './navigation';
import { PageLink } from './page-link';
import { PageHero } from './pages';
import { Production } from './production';

const extraLinks = [
    ['/conseils', 'Conseils et expertise', 'Advice and expertise'],
    ['/garantie', 'Garantie Protect Moteur', 'Protect Moteur warranty'],
    ['/allo-moteur', 'Allo Moteur', 'Allo Moteur'],
    ['/professionnels', 'Espace professionnel', 'Trade customers'],
    ['/authenticite', 'Vérifier un produit', 'Verify a product'],
    ['/mentions-legales', 'Mentions légales', 'Legal notice'],
    [
        '/politique-de-confidentialite',
        'Politique de confidentialité',
        'Privacy policy',
    ],
] as const;

const benefits = [
    [
        ShieldCheck,
        'Protection moteur',
        'Engine protection',
        'Respecter les spécifications prescrites pour limiter l’usure.',
        'Follow the required specifications to help limit wear.',
    ],
    [
        Flame,
        'Résistance thermique',
        'Thermal stability',
        'Choisir le grade adapté à la plage de températures de service.',
        'Choose a grade suited to the operating temperature range.',
    ],
    [
        Fuel,
        'Économie de carburant',
        'Fuel economy',
        'Comparer les propriétés d’économie d’énergie documentées pour la référence envisagée.',
        'Compare the documented energy-saving properties of the grade under consideration.',
    ],
    [
        Gauge,
        'Performance',
        'Performance',
        'Prendre en compte la charge et les conditions d’exploitation.',
        'Account for loads and operating conditions.',
    ],
    [
        Wrench,
        'Durabilité mécanique',
        'Component life',
        'Suivre le programme d’entretien et le renouvellement des fluides.',
        'Follow the maintenance schedule and fluid replacement intervals.',
    ],
    [
        Droplets,
        'Propreté du moteur',
        'Engine cleanliness',
        'Vérifier la catégorie de service applicable au moteur.',
        'Check the applicable engine service category.',
    ],
] as const;

export function Benefits({ english }: { english: boolean }) {
    return (
        <section className="section-band commercial-benefits" id="technique">
            <div className="site-width">
                <div data-reveal="heading">
                    <p className="eyebrow accent">
                        {english
                            ? 'Confidence. Quality. Performance.'
                            : 'Confiance. Qualité. Performance.'}
                    </p>
                    <h2>
                        {english
                            ? 'What to look for in a lubricant'
                            : 'Les critères qui font la différence'}
                    </h2>
                </div>
                <div className="commercial-benefit-grid" data-reveal-group>
                    {benefits.map(([Icon, fr, en, detailFr, detailEn]) => (
                        <article key={fr} data-reveal="rise">
                            <Icon size={23} strokeWidth={1.65} aria-hidden />
                            <h3>{english ? en : fr}</h3>
                            <p>{english ? detailEn : detailFr}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export function HomeSections({ english }: { english: boolean }) {
    const groups = [
        [
            '/services',
            '/meteore/engineering.webp',
            'Entretien et maintenance',
            'Servicing and maintenance',
            'Vidange, gestion de flottes, analyse des huiles et appui technique.',
            'Oil changes, fleet maintenance, oil analysis and technical support.',
        ],
        [
            '/secteurs',
            '/meteore/application-industriel.webp',
            'Solutions par secteur',
            'Industry solutions',
            'Des véhicules du quotidien aux équipements de production et de chantier.',
            'From everyday vehicles to production and construction equipment.',
        ],
    ] as const;

    return (
        <>
            <section
                className="section-band commercial-home-services"
                id="services"
            >
                <div className="site-width">
                    <div className="section-heading" data-reveal="heading">
                        <h2>
                            {english
                                ? 'Products and services for your operations'
                                : 'Nos services et solutions'}
                        </h2>
                        <PageLink className="text-link" href="/services">
                            {english ? 'All services' : 'Tous les services'}
                        </PageLink>
                    </div>
                    <div className="commercial-service-grid" data-reveal-group>
                        {groups.map(
                            ([href, image, fr, en, detailFr, detailEn]) => (
                                <PageLink
                                    key={href}
                                    className="commercial-service-card"
                                    data-reveal="media"
                                    href={href}
                                >
                                    <span className="commercial-service-photo">
                                        <img
                                            src={image}
                                            alt=""
                                            width="700"
                                            height="260"
                                            loading="lazy"
                                        />
                                    </span>
                                    <div className="commercial-service-content">
                                        <h3>{english ? en : fr}</h3>
                                        <p>{english ? detailEn : detailFr}</p>
                                        <ArrowRight size={20} aria-hidden />
                                    </div>
                                </PageLink>
                            ),
                        )}
                    </div>
                </div>
            </section>
            <section className="section-band commercial-network" id="reseau">
                <div
                    className="site-width commercial-network-grid"
                    data-reveal-group
                >
                    <article data-reveal="left">
                        <Earth size={28} aria-hidden />
                        <h2>
                            {english
                                ? 'An international network'
                                : 'Un réseau international'}
                        </h2>
                        <p>
                            {english
                                ? 'Select your country to find the relevant sales contact, product availability information and pickup options.'
                                : 'Sélectionnez votre pays pour trouver le contact commercial, vous renseigner sur la disponibilité des produits et connaître les options de retrait.'}
                        </p>
                        <PageLink
                            className="button secondary"
                            href="/distributeurs"
                        >
                            {english
                                ? 'Find a distributor'
                                : 'Trouver un distributeur'}
                        </PageLink>
                    </article>
                    <article data-reveal="right">
                        <h2>
                            {english
                                ? 'Become a MÉTÉORE distributor'
                                : 'Devenez distributeur MÉTÉORE'}
                        </h2>
                        <p>
                            {english
                                ? 'Tell us about your market, network and distribution capabilities.'
                                : 'Présentez-nous votre marché, votre réseau et votre capacité de distribution.'}
                        </p>
                        <PageLink
                            className="button primary"
                            href="/devenir-distributeur"
                        >
                            {english
                                ? 'Join our network'
                                : 'Rejoindre notre réseau'}
                        </PageLink>
                    </article>
                </div>
            </section>
        </>
    );
}

const news = [
    [
        '/produits#gamme',
        '/meteore/atelier.webp',
        'La gamme de lubrifiants MÉTÉORE',
        'The MÉTÉORE lubricants range',
        'Huiles moteur, fluides hydrauliques, transmission et AdBlue.',
        'Engine oils, hydraulic fluids, transmission oils and AdBlue.',
    ],
    [
        '/garantie',
        '/meteore/engineering.webp',
        'MÉTÉORE Protect Moteur',
        'MÉTÉORE Protect Moteur',
        'Le forfait d’entretien avec garantie moteur sous conditions.',
        'A maintenance package with engine warranty coverage subject to terms.',
    ],
    [
        '/distributeurs',
        '/meteore/application-heavy-duty.webp',
        'Développement du réseau international',
        'Building our international network',
        'Points de contact commerciaux et possibilités de distribution par marché.',
        'Sales contacts and distribution opportunities by market.',
    ],
] as const;

export function NewsSection({
    english,
    dedicated = false,
}: {
    english: boolean;
    dedicated?: boolean;
}) {
    return (
        <section className="section-band news-section" id="actualites">
            <div className="site-width">
                <div className="section-heading" data-reveal="heading">
                    <h2>{english ? 'MÉTÉORE news' : 'Actualités MÉTÉORE'}</h2>
                    {!dedicated && (
                        <PageLink className="text-link" href="/actualites">
                            {english ? 'All news' : 'Toutes les actualités'}
                        </PageLink>
                    )}
                </div>
                <div className="news-grid" data-reveal-group>
                    {news.map(([href, image, fr, en, detailFr, detailEn]) => (
                        <article key={href} data-reveal="media">
                            <div className="news-image">
                                <img src={image} alt="" loading="lazy" />
                            </div>
                            <h3>{english ? en : fr}</h3>
                            <p>{english ? detailEn : detailFr}</p>
                            <PageLink className="action-text" href={href}>
                                {english ? 'Learn more' : 'En savoir plus'}{' '}
                                <ArrowRight size={15} aria-hidden />
                            </PageLink>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export function Presentation({ english }: { english: boolean }) {
    const sections = [
        [
            'la-marque',
            'La marque',
            'The brand',
            'MÉTÉORE est la marque de lubrifiants d’OBCITO Énergies. Sa gamme s’adresse aux automobilistes, aux ateliers, aux gestionnaires de flottes et aux industries.',
            'MÉTÉORE is the lubricant brand of OBCITO Énergies. Its range serves drivers, workshops, fleet operators and industry.',
        ],
        [
            'philosophie',
            'Notre approche',
            'Our approach',
            'Confiance, qualité et performance guident notre travail. Le choix d’une référence part de l’usage, des prescriptions du constructeur et des conditions de fonctionnement.',
            'Confidence, quality and performance guide our work. Product selection starts with how equipment is used, manufacturer requirements and operating conditions.',
        ],
        [
            'solutions',
            'Notre gamme de solutions',
            'Our range',
            'La gamme couvre les huiles moteur et de transmission, les fluides hydrauliques et l’AdBlue. Consultez les caractéristiques et les conditionnements référence par référence.',
            'The range covers engine and transmission oils, hydraulic fluids and AdBlue. Browse characteristics and packaging options for each product.',
        ],
        [
            'pourquoi',
            'Qualité et traçabilité',
            'Quality and traceability',
            'Les fiches présentent les spécifications déclarées par produit. Notre équipe peut renseigner sur la documentation, le conditionnement et la traçabilité d’une référence.',
            'Product pages list the declared specifications. Our team can answer questions about documentation, packaging and traceability.',
        ],
        [
            'livraison',
            'Distribution internationale',
            'International distribution',
            'L’équipe export et les contacts locaux étudient les demandes par destination. Les possibilités de livraison et de retrait dépendent du pays et du conditionnement.',
            'The export team and local contacts review requests by destination. Delivery and pickup options depend on the country and packaging.',
        ],
        [
            'entreprise',
            'OBCITO Énergies',
            'OBCITO Énergies',
            'OBCITO Énergies commercialise, stocke et distribue des produits pétroliers. La société intervient également dans le négoce, le transport et d’autres activités du secteur des hydrocarbures.',
            'OBCITO Énergies markets, stores and distributes petroleum products. The company also operates in trading, transport and other activities in the hydrocarbons sector.',
        ],
    ] as const;
    const links = [
        '/produits',
        '/services',
        '/produits#gamme',
        '/authenticite',
        '/distributeurs',
        '/contact',
    ] as const;

    return (
        <main>
            <PageHero
                title={english ? 'About MÉTÉORE' : 'Qui sommes-nous ?'}
                intro={
                    english
                        ? 'The lubricant brand of OBCITO Énergies.'
                        : 'La marque de lubrifiants d’OBCITO Énergies.'
                }
                image="/meteore/engineering.webp"
            >
                <PageLink className="button primary" href="/produits">
                    {english ? 'Explore products' : 'Découvrir nos produits'}
                </PageLink>
            </PageHero>
            {sections.map(([id, fr, en, detailFr, detailEn], index) => (
                <section
                    className={`section-band${index % 2 ? ' shaded' : ''}`}
                    id={id}
                    key={id}
                >
                    <div
                        className="site-width commercial-story"
                        data-reveal="rise"
                    >
                        <h2>{english ? en : fr}</h2>
                        <div>
                            <p>{english ? detailEn : detailFr}</p>
                            <PageLink className="text-link" href={links[index]}>
                                {english ? 'Learn more' : 'En savoir plus'}
                            </PageLink>
                        </div>
                    </div>
                </section>
            ))}
            <Production english={english} />
        </main>
    );
}

export function AlloMoteur({ english }: { english: boolean }) {
    const tasks = [
        [
            'Diagnostic moteur',
            'Engine diagnostics',
            'Décrivez le bruit, la surchauffe ou la consommation inhabituelle.',
            'Describe unusual noise, overheating or consumption.',
        ],
        [
            'Choix du lubrifiant',
            'Lubricant selection',
            'Indiquez le véhicule, la motorisation et les prescriptions du manuel.',
            'Provide the vehicle, engine and manual specifications.',
        ],
        [
            'Vidange et mise à niveau',
            'Oil changes and top-ups',
            'Demandez à l’équipe si un atelier partenaire intervient près de vous.',
            'Ask the team about partner workshop availability near you.',
        ],
    ] as const;

    return (
        <main>
            <PageHero
                label="Allo Moteur"
                title={
                    english ? 'Talk to a technician' : 'Parlez à un technicien'
                }
                intro={
                    english
                        ? 'Get help with a lubricant, servicing or an engine issue.'
                        : 'Une question sur un lubrifiant, un entretien ou votre moteur ?'
                }
                image="/meteore/atelier.webp"
            >
                <a
                    className="button primary"
                    href={phoneHref(congoOffice.phone)}
                >
                    {english ? 'Call Kinshasa' : 'Appeler à Kinshasa'}
                </a>
                <PageLink
                    className="button page-masthead-secondary"
                    href="/contact#demande"
                >
                    {english ? 'Write to the team' : 'Écrire à l’équipe'}
                </PageLink>
            </PageHero>
            <section className="section-band">
                <div className="site-width page-feature-grid">
                    {tasks.map(([fr, en, detailFr, detailEn]) => (
                        <article key={fr} data-reveal="rise">
                            <h3>{english ? en : fr}</h3>
                            <p>{english ? detailEn : detailFr}</p>
                        </article>
                    ))}
                </div>
            </section>
        </main>
    );
}

const footerEmail = 'contact.fr@meteoreoil.com';

export function Footer({
    english,
    whatsappUrl,
}: {
    english: boolean;
    whatsappUrl?: string | null;
}) {
    return (
        <footer className="site-footer" id="contact">
            <div className="site-width">
                <div className="footer-layout" data-reveal-group>
                    <div className="footer-contact" data-reveal="rise">
                        <h2 className="footer-heading">Contact</h2>
                        <address>
                            <p>
                                <strong>Météore</strong>
                            </p>
                            <p>
                                {english
                                    ? 'A brand of OBCITO ENERGIES'
                                    : 'La marque de l’entreprise OBCITO ENERGIES'}
                            </p>
                            <p>3 rue de l’Arrivée</p>
                            <p>75015 Paris – France</p>
                            <a href={phoneHref(internationalOffice.phone)}>
                                <Phone size={15} aria-hidden />
                                <span>
                                    {english ? 'Tel.' : 'Tél.'}{' '}
                                    {internationalOffice.phone}
                                </span>
                            </a>
                            <a href={`mailto:${footerEmail}`}>
                                <Mail size={15} aria-hidden /> {footerEmail}
                            </a>
                            <PageLink className="footer-brand" href="/">
                                <img
                                    src="/meteore/logo.png"
                                    alt="MÉTÉORE"
                                    width="3188"
                                    height="1262"
                                    loading="lazy"
                                />
                            </PageLink>
                            {whatsappUrl && (
                                <a href={whatsappUrl}>WhatsApp Business</a>
                            )}
                        </address>
                    </div>
                    <nav
                        className="footer-sitemap"
                        aria-label={english ? 'Site map' : 'Plan du site'}
                        data-reveal="rise"
                    >
                        <h2 className="footer-heading">
                            {english ? 'Site map' : 'Plan du site'}
                        </h2>
                        <div className="footer-site-links">
                            {[navigation, extraLinks].map((links) => (
                                <ul key={links[0][0]}>
                                    {links.map(([href, fr, en]) => (
                                        <li key={href}>
                                            <PageLink href={href}>
                                                {english ? en : fr}
                                            </PageLink>
                                        </li>
                                    ))}
                                </ul>
                            ))}
                        </div>
                    </nav>
                    <div className="footer-veritas" data-reveal="rise">
                        <img
                            src="/meteore/bureau-veritas.webp"
                            alt="Bureau Veritas"
                            width="471"
                            height="588"
                            loading="lazy"
                        />
                    </div>
                </div>
                <div className="footer-bottom">
                    <span>© MÉTÉORE Lubrifiants · OBCITO Énergies</span>
                    <div className="footer-section-links">
                        {presentationLinks.slice(0, 2).map(([id, fr, en]) => (
                            <PageLink key={id} href={`/presentation#${id}`}>
                                {english ? en : fr}
                            </PageLink>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
