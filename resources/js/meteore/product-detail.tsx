import { router } from '@inertiajs/react';
import { ArrowLeft, ArrowRight, Download, FileText, Plus } from 'lucide-react';
import { useId, useState, type FormEvent } from 'react';
import '../../css/catalog-experience.css';
import {
    englishFilters,
    filters,
    inFamily,
    productHref,
    products,
    type Product,
} from './catalog';
import { localizedHref } from './navigation';
import { PageLink } from './page-link';
import { ProductImages } from './product-images';

function contactHref(subject: string, message: string) {
    const query = new URLSearchParams({ subject, message });
    return `/contact?${query}#demande`;
}

export function ProductDetailPage({
    product,
    english = false,
    onAdd,
}: {
    product: Product;
    english?: boolean;
    onAdd: (product: Product) => void;
}) {
    const copy = english
        ? {
              back: 'Back to the catalogue',
              grade: 'Grade / designation',
              type: 'Fluid type',
              reference: 'Product code',
              standards: 'Declared standards',
              oem: 'Manufacturer references',
              oemNote:
                  'Ask our technical team to verify the applicable requirements and approval status.',
              sizes: 'Catalogue pack sizes',
              availability: 'Availability and prices by market',
              shop: 'Order online',
              add: 'Add to quote',
              docs: 'Documentation',
              tds: 'Technical data sheet',
              sds: 'Safety data sheet',
              request: 'Request',
              download: 'Download',
              requestBody:
                  'Hello, I would like to request the following document',
              help: 'Confirm the viscosity and specification in the manufacturer’s manual before use.',
          }
        : {
              back: 'Retour au catalogue',
              grade: 'Grade / désignation',
              type: 'Type de fluide',
              reference: 'Code produit',
              standards: 'Normes déclarées',
              oem: 'Références constructeurs',
              oemNote:
                  'Demandez à notre équipe technique de vérifier les exigences applicables et le statut des homologations.',
              sizes: 'Conditionnements au catalogue',
              availability: 'Disponibilité et prix par pays',
              shop: 'Commander en ligne',
              add: 'Ajouter au devis',
              docs: 'Documentation',
              tds: 'Fiche technique',
              sds: 'Fiche de données de sécurité',
              request: 'Demander',
              download: 'Télécharger',
              requestBody: 'Bonjour, je souhaite recevoir le document suivant',
              help: 'Vérifiez la viscosité et la spécification dans le manuel du constructeur avant utilisation.',
          };
    const productReference = product.code
        ? `${product.name} (${product.code})`
        : product.name;

    return (
        <main className="section-band product-detail">
            <div className="site-width">
                <PageLink
                    className="text-link catalog-back"
                    href="/produits#gamme"
                >
                    <ArrowLeft size={17} aria-hidden /> {copy.back}
                </PageLink>
                <div className="product-detail-grid">
                    <ProductImages
                        key={product.id}
                        product={product}
                        english={english}
                        featured
                    />
                    <div className="product-detail-copy">
                        <p className="eyebrow accent">
                            {
                                (english ? englishFilters : filters)[
                                    product.category
                                ]
                            }
                        </p>
                        <h1>{product.name}</h1>
                        <p className="section-intro">
                            {english
                                ? product.descriptionEn
                                : product.description}
                        </p>
                        <dl className="product-detail-facts">
                            <div>
                                <dt>{copy.grade}</dt>
                                <dd>{product.grade}</dd>
                            </div>
                            <div>
                                <dt>{copy.type}</dt>
                                <dd>
                                    {english ? product.typeEn : product.type}
                                </dd>
                            </div>
                            {product.code && (
                                <div>
                                    <dt>{copy.reference}</dt>
                                    <dd>{product.code}</dd>
                                </div>
                            )}
                            {product.standards.length > 0 && (
                                <div>
                                    <dt>{copy.standards}</dt>
                                    <dd>{product.standards.join(' · ')}</dd>
                                </div>
                            )}
                            {product.manufacturerReferences.length > 0 && (
                                <div>
                                    <dt>{copy.oem}</dt>
                                    <dd>
                                        {product.manufacturerReferences.join(
                                            ' · ',
                                        )}
                                        <small>{copy.oemNote}</small>
                                    </dd>
                                </div>
                            )}
                            <div>
                                <dt>{copy.sizes}</dt>
                                <dd>
                                    <ul className="product-detail-sizes">
                                        {product.sizes.map((size) => (
                                            <li key={size}>{size} L</li>
                                        ))}
                                    </ul>
                                </dd>
                            </div>
                        </dl>
                        <p className="product-detail-note">{copy.help}</p>
                        <div className="editorial-actions">
                            <button
                                type="button"
                                className="button primary"
                                onClick={() => onAdd(product)}
                            >
                                <Plus size={17} aria-hidden /> {copy.add}
                            </button>
                            <PageLink
                                className="button secondary"
                                href={`/boutique?produit=${product.id}#commande`}
                            >
                                {copy.shop}
                            </PageLink>
                        </div>
                        <PageLink
                            className="text-link product-market-link"
                            href="/distributeurs"
                        >
                            {copy.availability}{' '}
                            <ArrowRight size={15} aria-hidden />
                        </PageLink>
                    </div>
                </div>
                <section
                    className="product-detail-documentation"
                    data-reveal="rise"
                >
                    <h2>{copy.docs}</h2>
                    <ul>
                        {(
                            [
                                [copy.tds, product.technicalDataSheet],
                                [copy.sds, product.safetyDataSheet],
                            ] as const
                        ).map(([title, files]) => {
                            const language = english ? 'en' : 'fr';
                            const fallback = english ? 'fr' : 'en';
                            const file = files?.[language] ?? files?.[fallback];

                            return (
                                <li key={title}>
                                    <FileText size={20} aria-hidden />
                                    <span>{title}</span>
                                    {file ? (
                                        <a
                                            className="text-link"
                                            href={file}
                                            download
                                        >
                                            {copy.download}
                                            {!files?.[language] &&
                                                ` (${fallback.toUpperCase()})`}
                                            <Download size={15} aria-hidden />
                                            <span className="sr-only">
                                                {' '}
                                                {title}
                                            </span>
                                        </a>
                                    ) : (
                                        <PageLink
                                            className="text-link"
                                            href={contactHref(
                                                `${title} · ${productReference}`,
                                                `${copy.requestBody} — ${title}, ${productReference}.`,
                                            )}
                                        >
                                            {copy.request}{' '}
                                            <ArrowRight size={15} aria-hidden />
                                            <span className="sr-only">
                                                {' '}
                                                {title}
                                            </span>
                                        </PageLink>
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                </section>
            </div>
        </main>
    );
}

const equipment = {
    car: {
        french: 'Automobile et utilitaire léger',
        english: 'Car and light commercial vehicle',
        categories: [1, 4, 5],
    },
    motorcycle: {
        french: 'Moto et scooter',
        english: 'Motorcycle and scooter',
        categories: [],
    },
    truck: {
        french: 'Poids lourd et autobus',
        english: 'Truck and bus',
        categories: [2, 3, 4, 5],
    },
    construction: {
        french: 'Engin de chantier ou minier',
        english: 'Construction or mining equipment',
        categories: [2, 3, 4, 5],
    },
    agriculture: {
        french: 'Équipement agricole',
        english: 'Agricultural equipment',
        categories: [2, 3, 4, 5],
    },
    industrial: {
        french: 'Machine industrielle',
        english: 'Industrial machinery',
        categories: [3, 4],
    },
    marine: {
        french: 'Équipement maritime',
        english: 'Marine equipment',
        categories: [],
    },
} as const;

type Equipment = keyof typeof equipment;

const finderLabels = {
    english: {
        title: 'Find your lubricant',
        intro: 'Enter the grade and specification from the manufacturer’s manual to look for catalogue matches. For a vehicle-specific recommendation, send us the vehicle details.',
        equipment: 'Vehicle or equipment',
        family: 'Fluid family',
        make: 'Make',
        model: 'Model',
        year: 'Year',
        engine: 'Engine or system',
        grade: 'Required grade / designation',
        standard: 'Required specification',
        search: 'Search the catalogue',
        select: 'Select an option',
        contact: 'Ask our technical team',
        results: 'Matching catalogue references',
        note: 'These results match the catalogue criteria you entered. Ask our team to confirm compatibility with your vehicle or equipment.',
        missing:
            'Enter the grade and specification to search the catalogue, or ask our technical team for help.',
        noResults:
            'The catalogue has no match for these criteria. Our technical team can review your requirements.',
        subject: 'Help choosing a lubricant',
        start: 'Hello, please help me find the right lubricant.',
    },
    french: {
        title: 'Trouvez votre lubrifiant',
        intro: 'Relevez le grade et la spécification dans le manuel du constructeur pour chercher les références correspondantes. Pour un conseil adapté à votre véhicule, transmettez-nous ses caractéristiques.',
        equipment: 'Véhicule ou équipement',
        family: 'Famille de fluides',
        make: 'Marque',
        model: 'Modèle',
        year: 'Année',
        engine: 'Motorisation ou système',
        grade: 'Grade / désignation recherché',
        standard: 'Spécification requise',
        search: 'Rechercher dans le catalogue',
        select: 'Choisissez une option',
        contact: 'Demander un conseil technique',
        results: 'Références correspondantes au catalogue',
        note: 'Les références correspondent aux critères saisis dans le catalogue. Notre équipe peut confirmer leur compatibilité avec votre véhicule ou votre équipement.',
        missing:
            'Saisissez le grade et la spécification pour lancer la recherche, ou demandez conseil à notre équipe technique.',
        noResults:
            'Aucune référence du catalogue ne correspond à ces critères. Notre équipe technique peut étudier votre demande.',
        subject: 'Aide au choix d’un lubrifiant',
        start: 'Bonjour, je souhaite être conseillé sur le choix d’un lubrifiant.',
    },
};

function normalize(value: string) {
    return value.toUpperCase().replace(/[^A-Z0-9]/g, '');
}

type FinderResult = {
    matches: Product[];
    searched: boolean;
    contact: string;
};

export function LubricantFinder({
    english = false,
    headingLevel = 2,
}: {
    english?: boolean;
    headingLevel?: 1 | 2;
}) {
    const language = english ? 'english' : 'french';
    const copy = finderLabels[language];
    const headingId = useId();
    const gradesId = useId();
    const standardsId = useId();
    const [vehicle, setVehicle] = useState<Equipment>('car');
    const [category, setCategory] = useState(1);
    const [result, setResult] = useState<FinderResult>();
    const categories: readonly number[] = equipment[vehicle].categories;
    const families = english ? englishFilters : filters;
    const subset = products.filter((product) => inFamily(product, category));
    const grades = [...new Set(subset.map((product) => product.grade))];
    const standards = [...new Set(subset.flatMap((product) => product.specs))];
    const Heading = headingLevel === 1 ? 'h1' : 'h2';

    function searchCatalogue(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        function read(name: string) {
            const value = formData.get(name);
            return typeof value === 'string' ? value.trim() : '';
        }
        const grade = normalize(read('grade'));
        const specification = normalize(read('specification'));
        const details = [
            [copy.equipment, equipment[vehicle][language]],
            [copy.family, category ? families[category] : ''],
            [copy.make, read('make')],
            [copy.model, read('model')],
            [copy.year, read('year')],
            [copy.engine, read('engine')],
            [copy.grade, read('grade')],
            [copy.standard, read('specification')],
        ]
            .filter(([, value]) => value)
            .map(([label, value]) => `${label} — ${value}`);

        const contact = contactHref(
            copy.subject,
            [copy.start, '', ...details].join('\n'),
        );
        if (categories.length === 0) {
            router.visit(localizedHref(contact, english));
            return;
        }
        const searched = Boolean(grade && specification);
        const matches = searched
            ? subset.filter(
                  (product) =>
                      normalize(product.grade) === grade &&
                      product.specs.some(
                          (spec) => normalize(spec) === specification,
                      ),
              )
            : [];
        setResult({
            matches,
            searched,
            contact,
        });
    }

    return (
        <section
            className="section-band finder-section"
            id="trouver-mon-lubrifiant"
            aria-labelledby={headingId}
        >
            <div className="site-width">
                <div className="finder-panel" data-reveal="rise">
                    <div>
                        <Heading id={headingId}>{copy.title}</Heading>
                        <p className="section-intro">{copy.intro}</p>
                    </div>
                    <form
                        className="finder-form"
                        onSubmit={searchCatalogue}
                        onChange={() => setResult(undefined)}
                    >
                        <div className="finder-fields">
                            <label>
                                {copy.equipment}
                                <select
                                    value={vehicle}
                                    onChange={(event) => {
                                        const next = event.currentTarget
                                            .value as Equipment;
                                        setVehicle(next);
                                        setCategory(
                                            equipment[next].categories[0] ?? 0,
                                        );
                                    }}
                                >
                                    {Object.entries(equipment).map(
                                        ([key, label]) => (
                                            <option key={key} value={key}>
                                                {label[language]}
                                            </option>
                                        ),
                                    )}
                                </select>
                            </label>
                            {categories.length > 0 && (
                                <label>
                                    {copy.family}
                                    <select
                                        value={category}
                                        onChange={(event) =>
                                            setCategory(
                                                Number(
                                                    event.currentTarget.value,
                                                ),
                                            )
                                        }
                                    >
                                        {categories.map((item) => (
                                            <option key={item} value={item}>
                                                {families[item]}
                                            </option>
                                        ))}
                                    </select>
                                </label>
                            )}
                            <label>
                                {copy.make}
                                <input name="make" type="text" maxLength={70} />
                            </label>
                            <label>
                                {copy.model}
                                <input
                                    name="model"
                                    type="text"
                                    maxLength={70}
                                />
                            </label>
                            <label>
                                {copy.year}
                                <input
                                    name="year"
                                    type="text"
                                    inputMode="numeric"
                                    pattern="[0-9]{4}"
                                    maxLength={4}
                                />
                            </label>
                            <label>
                                {copy.engine}
                                <input
                                    name="engine"
                                    type="text"
                                    maxLength={70}
                                />
                            </label>
                            <label>
                                {copy.grade}
                                <input
                                    name="grade"
                                    type="text"
                                    list={gradesId}
                                    maxLength={40}
                                />
                            </label>
                            <label>
                                {copy.standard}
                                <input
                                    name="specification"
                                    type="text"
                                    list={standardsId}
                                    maxLength={70}
                                />
                            </label>
                        </div>
                        <datalist id={gradesId}>
                            {grades.map((grade) => (
                                <option value={grade} key={grade} />
                            ))}
                        </datalist>
                        <datalist id={standardsId}>
                            {standards.map((spec) => (
                                <option value={spec} key={spec} />
                            ))}
                        </datalist>
                        <button className="button primary" type="submit">
                            {categories.length ? copy.search : copy.contact}
                            <ArrowRight size={16} aria-hidden />
                        </button>
                    </form>
                    {result && (
                        <div className="finder-result" aria-live="polite">
                            {result.matches.length > 0 ? (
                                <>
                                    <h3>{copy.results}</h3>
                                    <p>{copy.note}</p>
                                    <ul>
                                        {result.matches.map((product) => (
                                            <li key={product.id}>
                                                <PageLink
                                                    className="text-link"
                                                    href={productHref(product)}
                                                >
                                                    {product.name}
                                                    {product.code &&
                                                        ` · ${product.code}`}
                                                    <ArrowRight
                                                        size={15}
                                                        aria-hidden
                                                    />
                                                </PageLink>
                                            </li>
                                        ))}
                                    </ul>
                                </>
                            ) : (
                                <p>
                                    {result.searched
                                        ? copy.noResults
                                        : copy.missing}
                                </p>
                            )}
                            <PageLink
                                className="text-link"
                                href={result.contact}
                            >
                                {copy.contact}{' '}
                                <ArrowRight size={15} aria-hidden />
                            </PageLink>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
