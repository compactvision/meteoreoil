import '../../css/privacy.css';
import { internationalOffice, publisherEmail } from './markets';
import { localizedHref } from './navigation';
import { PageHero } from './pages';

const privacyPath = '/politique-de-confidentialite';

export function PrivacyNotice({ english }: { english: boolean }) {
    return (
        <p className="privacy-notice">
            {english
                ? 'We use your information to respond to your request.'
                : 'Vos données servent à traiter votre demande.'}{' '}
            <a
                className="text-link"
                href={localizedHref(privacyPath, english)}
                target="_blank"
                rel="noopener"
            >
                {english ? 'Privacy policy' : 'Politique de confidentialité'}
                <span className="sr-only">
                    {english ? ' (opens in a new tab)' : ' (nouvel onglet)'}
                </span>
            </a>
        </p>
    );
}

const sections = [
    {
        id: 'demandes',
        fr: {
            title: 'Demandes et commandes',
            paragraphs: [
                'Lorsque vous utilisez un formulaire, nous recevons les données que vous saisissez. Selon la demande, il peut s’agir de votre nom, de vos coordonnées, de votre société, de votre destination, de votre message, des informations sur votre véhicule ou votre activité, ainsi que des produits, quantités et préférences de livraison ou de paiement.',
                'Nous utilisons ces données pour répondre aux questions, préparer des devis et commandes, organiser les prestations et examiner les candidatures de distribution. Lorsqu’il s’applique, le RGPD permet ces traitements pour prendre les mesures précontractuelles que vous demandez, répondre à nos obligations légales ou poursuivre notre intérêt légitime à traiter les demandes et à assurer le fonctionnement du site, selon le cas.',
                'Les formulaires indiquent les champs obligatoires. Ces informations sont nécessaires pour recevoir et traiter la demande correspondante.',
            ],
        },
        en: {
            title: 'Enquiries and orders',
            paragraphs: [
                'When you use a form, we receive the information you enter. Depending on your request, this can include your name, contact details, company, destination, message, vehicle or business information, and products, quantities and delivery or payment preferences.',
                'We use this information to answer enquiries, prepare quotes and orders, arrange services and review distributor applications. Where the GDPR applies, processing is based on taking pre-contractual steps at your request, meeting our legal obligations or pursuing our legitimate interest in responding to enquiries and operating the website, as applicable.',
                'The forms identify required fields. We need that information to receive and handle the corresponding request.',
            ],
        },
    },
    {
        id: 'navigation',
        fr: {
            title: 'Navigation, cookies et stockage local',
            paragraphs: [
                'Le site utilise des cookies de session et de sécurité pour faire fonctionner la navigation et protéger les formulaires. Le fonctionnement et la sécurité du serveur peuvent nécessiter le traitement de données techniques telles que l’adresse IP et le type de navigateur.',
                'Le panier et le devis utilisent le stockage local du navigateur pour mémoriser les produits et quantités sélectionnés. Vous pouvez vider le panier ou le devis, ou effacer les données du site dans les paramètres de votre navigateur.',
                'Le compteur de fréquentation additionne les visites par jour, page et langue côté serveur. Les totaux sont enregistrés sans identifiant de visiteur.',
            ],
        },
        en: {
            title: 'Browsing, cookies and local storage',
            paragraphs: [
                'The website uses session and security cookies to support browsing and protect forms. Server operations and security may involve processing technical information such as your IP address and browser type.',
                'The cart and quote use your browser’s local storage to remember selected products and quantities. You can empty the cart or quote, or clear the site data in your browser settings.',
                'The server counts visits by day, page and language. The totals are stored without a visitor identifier.',
            ],
        },
    },
    {
        id: 'destinataires',
        fr: {
            title: 'Destinataires et services externes',
            paragraphs: [
                'Les informations sont destinées aux personnes chargées de traiter votre demande chez OBCITO Énergies. Les prestataires qui assurent l’hébergement et la maintenance du site peuvent y avoir accès dans le cadre de leurs missions.',
                'Si vous choisissez de contacter MÉTÉORE sur WhatsApp ou d’ouvrir un lien vers un autre site, le service externe applique ses propres règles de confidentialité aux données qu’il reçoit.',
                'Vous pouvez nous écrire pour obtenir des informations sur les destinataires, le lieu du traitement et les garanties applicables en cas de transfert international.',
            ],
        },
        en: {
            title: 'Recipients and external services',
            paragraphs: [
                'Information is intended for the people responsible for handling your request at OBCITO Énergies. Website hosting and maintenance providers may have access in the course of their work.',
                'If you choose to contact MÉTÉORE on WhatsApp or follow a link to another website, the external service applies its own privacy policy to the information it receives.',
                'You can write to us for information about recipients, processing locations and safeguards that apply to international transfers.',
            ],
        },
    },
    {
        id: 'conservation',
        fr: {
            title: 'Conservation des données',
            paragraphs: [
                'La durée de conservation des demandes dépend du temps nécessaire pour y répondre et en assurer le suivi, puis des obligations légales applicables ou des besoins liés à un éventuel litige. La conservation des données techniques dépend des besoins de fonctionnement et de sécurité du site.',
            ],
        },
        en: {
            title: 'Data retention',
            paragraphs: [
                'How long we retain enquiries depends on the time needed to respond and follow up, followed by any applicable legal obligations or the need to deal with a potential dispute. Technical data retention depends on website operations and security needs.',
            ],
        },
    },
] as const;

export function PrivacyPage({ english }: { english: boolean }) {
    const language = english ? 'en' : 'fr';

    return (
        <main>
            <PageHero
                title={
                    english ? 'Privacy policy' : 'Politique de confidentialité'
                }
                intro={
                    english
                        ? 'How MÉTÉORE uses your data when you browse or send a request.'
                        : 'Comment MÉTÉORE utilise vos données lorsque vous naviguez ou envoyez une demande.'
                }
            />
            <div className="site-width privacy-policy">
                <section aria-labelledby="privacy-controller">
                    <h2 id="privacy-controller">
                        {english
                            ? 'Who is responsible for your data?'
                            : 'Qui est responsable de vos données ?'}
                    </h2>
                    <p>
                        {english
                            ? 'OBCITO Énergies operates the MÉTÉORE website and is responsible for the personal data described in this policy.'
                            : 'OBCITO Énergies édite le site MÉTÉORE et est responsable du traitement des données personnelles décrit dans cette politique.'}
                    </p>
                    <address>
                        OBCITO Énergies · {internationalOffice.address}
                    </address>
                </section>
                {sections.map(({ id, [language]: { title, paragraphs } }) => (
                    <section aria-labelledby={`privacy-${id}`} key={id}>
                        <h2 id={`privacy-${id}`}>{title}</h2>
                        {paragraphs.map((paragraph) => (
                            <p key={paragraph}>{paragraph}</p>
                        ))}
                    </section>
                ))}
                <section aria-labelledby="privacy-rights">
                    <h2 id="privacy-rights">
                        {english
                            ? 'Your rights and how to contact us'
                            : 'Vos droits et comment nous contacter'}
                    </h2>
                    <p>
                        {english
                            ? 'Depending on the applicable law and the circumstances, you can ask to access, correct, delete or receive a copy of your data, or ask us to restrict or stop certain uses.'
                            : 'Selon le droit applicable et votre situation, vous pouvez demander l’accès à vos données, leur rectification, leur effacement, leur portabilité ou la limitation de leur traitement. Vous pouvez aussi vous opposer à certains traitements.'}
                    </p>
                    <p>
                        {english
                            ? 'To exercise your rights, write to '
                            : 'Pour exercer vos droits, écrivez à '}
                        <a href={`mailto:${publisherEmail}`}>
                            {publisherEmail}
                        </a>
                        .
                    </p>
                    <p>
                        {english
                            ? 'You can also lodge a complaint with the relevant data protection authority. In France, this is the '
                            : 'Vous pouvez aussi saisir l’autorité de protection des données compétente. En France, il s’agit de la '}
                        <a
                            className="text-link"
                            href="https://www.cnil.fr/fr/plaintes"
                        >
                            CNIL
                        </a>
                        .
                    </p>
                </section>
            </div>
        </main>
    );
}
