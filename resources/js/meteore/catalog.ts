import productRecords from '../../data/meteore-products.json';

export const filters = [
    'Toute la gamme',
    'Moteur véhicules légers',
    'Moteur poids lourds & engins',
    'Hydrauliques',
    'Transmission',
    'AdBlue',
];

type ProductPhoto = [file: string, caption: string];
const illustration = 'Bidon de 5 L · visuel d’illustration';

const productPhotos = {
    SAE40: [
        ['sae40-5l-recto', '5 L · recto'],
        ['sae40-5l-verso', '5 L · verso'],
        ['sae40-1l', '1 L'],
        ['sae40-20l', '20 L'],
    ],
    SAE50: [
        ['sae50-5l-recto', '5 L · recto'],
        ['sae50-5l-verso', '5 L · verso'],
        ['sae50-1l', '1 L'],
        ['sae50-20l', '20 L'],
    ],
    '5W30': [['5w30-5l', illustration]],
    '5W40': [['5w40-5l', illustration]],
    '5W50': [['5w50-5l', illustration]],
    '10W30': [['10w30-5l', illustration]],
    '10W40': [['10w40-5l', illustration]],
    '15W30': [['15w30-5l', illustration]],
    '15W40': [['15w40-5l', illustration]],
    '15W40 E7': [['15w40-e7-5l', illustration]],
    '15W50': [['15w50-5l', illustration]],
    '20W50': [['20w50-5l', illustration]],
    '68HM': [
        ['hm68-5l', '5 L'],
        ['hm68-5l-illustration', illustration],
        ['hm68-5l-etiquette', '5 L · autre étiquette'],
        ['hm68-1l', '1 L'],
        ['hm68-20l', '20 L'],
    ],
    '68HV': [['hv68-5l', illustration]],
    '80W90': [['80w90-5l', illustration]],
    SAE90: [
        ['sae90-5l', '5 L'],
        ['sae90-5l-illustration', illustration],
        ['sae90-1l', '1 L'],
        ['sae90-20l', '20 L'],
    ],
    'ATF III': [
        ['atf-iii-5l', '5 L'],
        ['atf-iii-5l-illustration', illustration],
        ['atf-iii-5l-etiquette', '5 L · autre étiquette'],
        ['atf-iii-1l', '1 L'],
        ['atf-iii-20l', '20 L'],
    ],
    'CVT VERTE': [['cvt-verte-5l', illustration]],
    'AD BLUE': [['ad-blue-5l', illustration]],
} satisfies Record<string, [ProductPhoto, ...ProductPhoto[]]>;

const engineGrades = [
    'SAE 40',
    'SAE 50',
    '5W30',
    '5W40',
    '5W50',
    '10W30',
    '10W40',
    '15W30',
    '15W40',
    '15W50',
    '20W50',
];
const gradeOrder = new Map(engineGrades.map((grade, index) => [grade, index]));

export const englishFilters = [
    'All products',
    'Passenger car engine oils',
    'Heavy-duty engine oils',
    'Hydraulic oils',
    'Transmission fluids',
    'AdBlue',
];

type LocalizedDocuments = Partial<Record<'fr' | 'en', string>>;
type ProductRecord = (typeof productRecords)[number] & {
    alsoIn?: number[];
    technicalDataSheet?: LocalizedDocuments;
    safetyDataSheet?: LocalizedDocuments;
};

const manufacturerSpec = /^(ALLISON|MB|EATON|PARKER|MAN|ZF|DEXRON)\b/;

export const products = productRecords
    .map((record: ProductRecord) => ({
        ...record,
        name: `MÉTÉORE ${record.name}`,
        photos: productPhotos[record.name as keyof typeof productPhotos],
        standards: record.specs.filter((spec) => !manufacturerSpec.test(spec)),
        manufacturerReferences: record.specs.filter((spec) =>
            manufacturerSpec.test(spec),
        ),
    }))
    .sort(
        (first, second) =>
            (gradeOrder.get(first.grade) ?? engineGrades.length) -
            (gradeOrder.get(second.grade) ?? engineGrades.length),
    );

export type Product = (typeof products)[number];

export function inFamily(product: Product, family: number) {
    return product.category === family || !!product.alsoIn?.includes(family);
}

export function productHref({ slug }: Product) {
    return `/produits/${slug}`;
}

export function getProductBySlug(slug: string | undefined) {
    return products.find((product) => product.slug === slug);
}
