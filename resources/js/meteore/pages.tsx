import { Check, Mail, MapPin, Phone } from 'lucide-react';
import type { ReactNode } from 'react';
import {
    contactOffices,
    exportEmail,
    getCountryName,
    internationalOffice,
    phoneHref,
    publisherEmail,
} from './markets';
import { PageLink } from './page-link';

export function PageHero({
    label,
    title,
    intro,
    image,
    children,
}: {
    label?: string;
    title: string;
    intro: string;
    image?: string;
    children?: ReactNode;
}) {
    return (
        <section className="section-band page-masthead">
            {image && (
                <img
                    className="page-masthead-image"
                    src={image}
                    alt=""
                    fetchPriority="high"
                />
            )}
            <div className="site-width page-masthead-wrap">
                <div className="page-masthead-copy" data-reveal="left">
                    {label && <p className="eyebrow">{label}</p>}
                    <h1>{title}</h1>
                    <p className="section-intro">{intro}</p>
                    {children && (
                        <div className="page-masthead-actions">{children}</div>
                    )}
                </div>
            </div>
        </section>
    );
}

export function GuaranteePage({ english }: { english: boolean }) {
    const items = [
        [
            'Le lubrifiant MÉTÉORE',
            'MÉTÉORE lubricant',
            'Une huile adaptée à l’usage du moteur.',
            'An oil suited to the engine’s application.',
        ],
        [
            'Deux filtres',
            'Two filters',
            'Le remplacement des filtres inclus dans le forfait.',
            'Filter replacement is included in the package.',
        ],
        [
            'La main-d’œuvre',
            'Labour',
            'L’entretien réalisé dans un garage agréé.',
            'Servicing at an authorised workshop.',
        ],
        [
            'La garantie casse moteur',
            'Engine breakdown warranty',
            'Le remplacement du moteur en cas de panne causée par nos lubrifiants, selon les conditions du forfait.',
            'Engine replacement if our lubricants caused the failure, subject to the terms of the package.',
        ],
    ] as const;

    return (
        <main>
            <PageHero
                title="MÉTÉORE Protect Moteur"
                intro={
                    english
                        ? 'A maintenance package with engine breakdown coverage, subject to local availability and terms.'
                        : 'Un forfait d’entretien avec garantie casse moteur, selon les conditions du forfait et sa disponibilité locale.'
                }
                image="/meteore/application-heavy-duty.webp"
            >
                <PageLink
                    className="button primary"
                    href="/contact?subject=Protect%20Moteur#demande"
                >
                    {english ? 'Contact the team' : 'Contacter l’équipe'}
                </PageLink>
                <a className="button page-masthead-secondary" href="#forfait">
                    {english ? 'See what is included' : 'Voir le forfait'}
                </a>
            </PageHero>
            <section className="section-band" id="forfait">
                <div className="site-width">
                    <div className="page-editorial-head">
                        <h2>
                            {english
                                ? 'What is included'
                                : 'Ce que comprend le forfait'}
                        </h2>
                    </div>
                    <div className="page-feature-grid">
                        {items.map(([fr, en, detailFr, detailEn]) => (
                            <article key={fr}>
                                <span className="page-feature-icon">
                                    <Check size={20} aria-hidden />
                                </span>
                                <h3>{english ? en : fr}</h3>
                                <p>{english ? detailEn : detailFr}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}

export function ContactPage({
    english,
    whatsappUrl,
    inquiry,
}: {
    english: boolean;
    whatsappUrl?: string | null;
    inquiry: ReactNode;
}) {
    return (
        <main>
            <PageHero
                title="Contact"
                intro={
                    english
                        ? 'Contact our team for product, service, export and distribution enquiries.'
                        : 'Contactez notre équipe pour vos demandes de produits, de services, d’exportation ou de distribution.'
                }
            >
                <a className="button primary" href="#demande">
                    <Mail size={18} aria-hidden />{' '}
                    {english ? 'Send an enquiry' : 'Envoyer une demande'}
                </a>
                {whatsappUrl ? (
                    <a
                        className="button page-masthead-secondary"
                        href={whatsappUrl}
                    >
                        WhatsApp Business
                    </a>
                ) : (
                    <PageLink
                        className="button page-masthead-secondary"
                        href="/allo-moteur"
                    >
                        Allo Moteur
                    </PageLink>
                )}
            </PageHero>
            <section className="section-band" id="demande">
                <div className="site-width commercial-story">
                    <div>
                        <h2>
                            {english
                                ? 'Send us your request'
                                : 'Adressez-nous votre demande'}
                        </h2>
                        <p>
                            {english
                                ? 'For international sales enquiries, you can also contact our export team.'
                                : 'Pour vos demandes commerciales à l’international, vous pouvez aussi joindre notre équipe export.'}
                        </p>
                        <a className="text-link" href={`mailto:${exportEmail}`}>
                            {exportEmail}
                        </a>
                    </div>
                    {inquiry}
                </div>
            </section>
            <section className="section-band shaded" id="coordonnees">
                <div className="site-width">
                    <div className="page-editorial-head">
                        <h2>
                            {english
                                ? 'Sales contacts'
                                : 'Nos contacts commerciaux'}
                        </h2>
                    </div>
                    <div className="page-feature-grid contact-grid">
                        {contactOffices.map(
                            ([
                                code,
                                {
                                    label,
                                    labelEn,
                                    city,
                                    address,
                                    emails,
                                    phone,
                                },
                            ]) => (
                                <article key={code}>
                                    <span className="page-feature-icon">
                                        <MapPin size={20} aria-hidden />
                                    </span>
                                    <h3>
                                        {(english ? labelEn : label) ??
                                            getCountryName(code, english)}
                                    </h3>
                                    <address className="contact-card-address">
                                        <p className="contact-location">
                                            {city}
                                        </p>
                                        {address && <p>{address}</p>}
                                    </address>
                                    <div className="contact-card-links">
                                        {emails?.map((email) => (
                                            <a
                                                key={email}
                                                href={`mailto:${email}`}
                                            >
                                                <Mail size={15} aria-hidden />
                                                <span>{email}</span>
                                            </a>
                                        ))}
                                        {phone && (
                                            <a href={phoneHref(phone)}>
                                                <Phone size={15} aria-hidden />
                                                <span>{phone}</span>
                                            </a>
                                        )}
                                    </div>
                                </article>
                            ),
                        )}
                    </div>
                </div>
            </section>
        </main>
    );
}

export function TradePage({
    english,
    onQuote,
}: {
    english: boolean;
    onQuote: () => void;
}) {
    const loyaltyInquiry = new URLSearchParams({
        subject: english ? 'Loyalty programme' : 'Programme de fidélité',
        message: english
            ? 'I would like to hear when the MÉTÉORE loyalty programme is available in my market.'
            : 'Je souhaite être informé de l’ouverture du programme de fidélité MÉTÉORE sur mon marché.',
    });

    return (
        <main>
            <PageHero
                title={english ? 'Trade customers' : 'Espace professionnel'}
                intro={
                    english
                        ? 'Bulk orders, fleet support and distribution enquiries for your business.'
                        : 'Achats en volume, accompagnement des flottes et distribution pour votre entreprise.'
                }
                image="/meteore/application-heavy-duty.webp"
            >
                <button
                    type="button"
                    className="button primary"
                    onClick={onQuote}
                >
                    {english ? 'Open my quote' : 'Ouvrir mon devis'}
                </button>
                <PageLink
                    className="button page-masthead-secondary"
                    href="/produits#gamme"
                >
                    {english ? 'Select products' : 'Choisir des produits'}
                </PageLink>
            </PageHero>
            <section className="section-band">
                <div className="site-width page-feature-grid">
                    <article>
                        <h3>{english ? 'Bulk orders' : 'Achats en volume'}</h3>
                        <p>
                            {english
                                ? 'Specify your requirements for cartons, drums or pallets when requesting a quote.'
                                : 'Précisez vos besoins en cartons, fûts ou palettes dans votre demande de devis.'}
                        </p>
                        <PageLink className="text-link" href="/boutique">
                            {english
                                ? 'Prepare an order'
                                : 'Préparer une commande'}
                        </PageLink>
                    </article>
                    <article>
                        <h3>
                            {english
                                ? 'Supply and maintenance'
                                : 'Approvisionnement et entretien'}
                        </h3>
                        <p>
                            {english
                                ? 'Discuss recurring supply, servicing and lubricant monitoring for your operations.'
                                : 'Échangez avec l’équipe sur vos besoins récurrents, l’entretien ou le suivi des lubrifiants.'}
                        </p>
                        <PageLink className="text-link" href="/services">
                            {english ? 'Explore services' : 'Voir les services'}
                        </PageLink>
                    </article>
                    <article>
                        <h3>{english ? 'Distribution' : 'Distribution'}</h3>
                        <p>
                            {english
                                ? 'Submit a distribution proposal for your market.'
                                : 'Soumettez une proposition de distribution sur votre marché.'}
                        </p>
                        <PageLink
                            className="text-link"
                            href="/devenir-distributeur"
                        >
                            {english
                                ? 'Apply as a distributor'
                                : 'Devenir distributeur'}
                        </PageLink>
                    </article>
                </div>
            </section>
            <section className="section-band shaded">
                <div className="site-width commercial-story">
                    <h2>
                        {english
                            ? 'Loyalty programme'
                            : 'Programme de fidélité'}
                    </h2>
                    <div>
                        <p>
                            {english
                                ? 'Register your interest to hear when the programme is available in your market.'
                                : 'Signalez votre intérêt pour être informé lorsque le programme sera disponible sur votre marché.'}
                        </p>
                        <PageLink
                            className="button secondary"
                            href={`/contact?${loyaltyInquiry.toString()}#demande`}
                        >
                            {english
                                ? 'Register my interest'
                                : 'Signaler mon intérêt'}
                        </PageLink>
                    </div>
                </div>
            </section>
        </main>
    );
}

export function LegalPage({ english }: { english: boolean }) {
    return (
        <main>
            <PageHero
                title={english ? 'Legal notice' : 'Mentions légales'}
                intro={
                    english
                        ? 'Information about the publisher and your enquiries.'
                        : 'Informations sur l’éditeur et le traitement de vos demandes.'
                }
            />
            <section className="section-band">
                <div className="site-width commercial-story">
                    <h2>{english ? 'Website publisher' : 'Éditeur du site'}</h2>
                    <div>
                        <p>OBCITO Énergies · {internationalOffice.address}</p>
                        <a
                            className="text-link"
                            href={`mailto:${publisherEmail}`}
                        >
                            {publisherEmail}
                        </a>
                    </div>
                </div>
            </section>
            <section className="section-band shaded">
                <div className="site-width commercial-story">
                    <h2>{english ? 'Your enquiries' : 'Vos demandes'}</h2>
                    <div>
                        <p>
                            {english
                                ? 'We use the information submitted through our forms to review your request and contact you about it. For questions about the information you provided, contact OBCITO Énergies.'
                                : 'Les informations saisies dans nos formulaires servent à examiner votre demande et à y répondre. Pour toute question concernant les informations transmises, contactez OBCITO Énergies.'}
                        </p>
                        <div className="editorial-actions">
                            <PageLink
                                className="text-link"
                                href="/contact#demande"
                            >
                                {english ? 'Contact us' : 'Nous contacter'}
                            </PageLink>
                            <PageLink
                                className="text-link"
                                href="/politique-de-confidentialite"
                            >
                                {english
                                    ? 'Privacy policy'
                                    : 'Politique de confidentialité'}
                            </PageLink>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
