import {
    Anchor,
    Car,
    Factory,
    FlaskConical,
    Fuel,
    GraduationCap,
    HardHat,
    PackageCheck,
    Pickaxe,
    Tractor,
    Truck,
    Wrench,
    type LucideIcon,
} from 'lucide-react';

type Copy = [french: string, english: string];

type Service = {
    icon: LucideIcon;
    name: Copy;
    description: Copy;
    action: Copy;
};

const quote: Copy = ['Demander un devis', 'Request a quote'];
const callback: Copy = ['Être rappelé', 'Request a callback'];

export const services: Service[] = [
    {
        icon: Wrench,
        name: [
            'Vidange et entretien automobile',
            'Oil changes and vehicle maintenance',
        ],
        description: [
            'Préparez une vidange, le remplacement des filtres et l’entretien courant avec notre équipe. L’intervention et le garage partenaire sont confirmés selon votre localisation.',
            'Plan oil changes, filter replacements and routine maintenance with our team. We confirm the services and partner workshop available in your area.',
        ],
        action: ['Demander un rendez-vous', 'Request an appointment'],
    },
    {
        icon: Truck,
        name: ['Lubrification des flottes', 'Fleet lubrication'],
        description: [
            'Établissez un plan de lubrification selon les motorisations, les usages et les cycles d’entretien de votre parc.',
            'Build a lubrication plan around your fleet’s engines, operating conditions and maintenance schedules.',
        ],
        action: quote,
    },
    {
        icon: FlaskConical,
        name: [
            'Analyse des huiles et maintenance préventive',
            'Oil analysis and preventive maintenance',
        ],
        description: [
            'Étudions vos besoins de suivi des huiles en service pour repérer les signes d’usure ou de contamination et orienter la maintenance.',
            'Discuss in-service oil monitoring to identify signs of wear or contamination and guide maintenance decisions.',
        ],
        action: callback,
    },
    {
        icon: Fuel,
        name: [
            'Assistance et conseil technique',
            'Technical support and advice',
        ],
        description: [
            'Soumettez les spécifications de votre véhicule ou équipement pour identifier le grade, les normes et le conditionnement adaptés.',
            'Share your vehicle or equipment specifications so we can help identify a suitable grade, standard and pack size.',
        ],
        action: callback,
    },
    {
        icon: PackageCheck,
        name: ['Approvisionnement professionnel', 'Professional supply'],
        description: [
            'Préparez vos commandes en volume et discutez de vos besoins de stockage, de livraison ou d’approvisionnement régulier.',
            'Plan bulk orders and discuss storage, delivery or recurring supply requirements.',
        ],
        action: quote,
    },
    {
        icon: GraduationCap,
        name: ['Formation technique', 'Technical training'],
        description: [
            'Présentez vos besoins de formation au choix, au stockage et à l’utilisation des lubrifiants pour vos équipes et distributeurs.',
            'Discuss training in lubricant selection, storage and use for your teams and distributors.',
        ],
        action: callback,
    },
];

const familyLabels = {
    1: ['Huiles véhicules légers', 'Light vehicle oils'],
    2: ['Huiles poids lourds et engins', 'Heavy-duty engine oils'],
    3: ['Fluides hydrauliques', 'Hydraulic fluids'],
    4: ['Huiles de transmission', 'Transmission oils'],
    5: ['AdBlue pour systèmes SCR', 'AdBlue for SCR systems'],
} satisfies Record<number, Copy>;

export type ProductFamily = keyof typeof familyLabels;

export function familyLabel(family: ProductFamily, english: boolean) {
    return familyLabels[family][english ? 1 : 0];
}

type Sector = {
    icon: LucideIcon;
    name: Copy;
    challenge: Copy;
    approach: Copy;
    image: string;
    families: ProductFamily[];
};

export const sectors = {
    automobile: {
        icon: Car,
        name: ['Automobile', 'Automotive'],
        challenge: [
            'Les trajets courts, les démarrages fréquents et les variations de température sollicitent le moteur. Le grade SAE et les normes requises varient selon la motorisation.',
            'Short trips, frequent starts and temperature swings put engines under strain. Required SAE grades and specifications vary by engine.',
        ],
        approach: [
            'Vérifiez le carnet d’entretien pour choisir l’huile moteur et, si nécessaire, le fluide de transmission adapté à votre véhicule.',
            'Check the owner’s manual to select the right engine oil and transmission fluid for your vehicle.',
        ],
        image: '/meteore/application-auto-moto.webp',
        families: [1, 4],
    },
    'transport-logistique': {
        icon: Truck,
        name: ['Transport et logistique', 'Transport and logistics'],
        challenge: [
            'La charge, les longues distances et les arrêts fréquents imposent des contraintes différentes aux moteurs, aux transmissions et aux systèmes de dépollution.',
            'Heavy loads, long distances and frequent stops place different demands on engines, transmissions and emissions systems.',
        ],
        approach: [
            'Identifiez les références par véhicule et construisez un plan d’approvisionnement par volume et cycle d’entretien.',
            'Identify suitable products for each vehicle and plan supply by volume and maintenance interval.',
        ],
        image: '/meteore/application-heavy-duty.webp',
        families: [2, 4, 5],
    },
    'mines-carrieres': {
        icon: Pickaxe,
        name: ['Mines et carrières', 'Mining and quarrying'],
        challenge: [
            'Poussières, charges élevées et horaires prolongés exigent une attention particulière aux moteurs, aux ponts et aux circuits hydrauliques.',
            'Dust, high loads and long shifts demand particular attention to engines, axles and hydraulic systems.',
        ],
        approach: [
            'Précisez vos contraintes de site, le parc d’engins et les spécifications de chaque circuit pour établir un plan de lubrification et de suivi.',
            'Share your site constraints, equipment fleet and system specifications to plan lubrication and monitoring.',
        ],
        image: '/meteore/application-industriel.webp',
        families: [2, 3, 4],
    },
    btp: {
        icon: HardHat,
        name: [
            'Bâtiment et travaux publics',
            'Construction and civil engineering',
        ],
        challenge: [
            'Les engins de chantier alternent charges, régimes et conditions d’exposition au fil des opérations.',
            'Construction equipment cycles through changing loads, speeds and operating environments.',
        ],
        approach: [
            'Passez en revue les besoins des moteurs diesel, des circuits hydrauliques et des transmissions en tenant compte de la documentation de chaque engin.',
            'Review diesel engine, hydraulic circuit and transmission requirements against each machine’s documentation.',
        ],
        image: '/meteore/application-heavy-duty.webp',
        families: [2, 3, 4],
    },
    industries: {
        icon: Factory,
        name: ['Industries', 'Industry'],
        challenge: [
            'La continuité de production dépend du bon fonctionnement des presses, centrales hydrauliques et réducteurs.',
            'Production uptime depends on reliable presses, hydraulic power units and gearboxes.',
        ],
        approach: [
            'Comparez viscosité, normes et conditions de fonctionnement pour choisir les fluides hydrauliques et étudier les besoins des engrenages avec notre équipe.',
            'Compare viscosity, standards and operating conditions to select hydraulic fluids and review gear requirements with our team.',
        ],
        image: '/meteore/application-industriel.webp',
        families: [3, 4],
    },
    agriculture: {
        icon: Tractor,
        name: ['Agriculture', 'Agriculture'],
        challenge: [
            'Les périodes de forte activité et les équipements polyvalents nécessitent des stocks adaptés et des entretiens préparés avant saison.',
            'Intensive seasons and multipurpose equipment require the right supplies and maintenance planning before work starts.',
        ],
        approach: [
            'Recensez les moteurs, circuits hydrauliques et transmissions du parc. L’équipe peut étudier vos besoins de conditionnement et d’approvisionnement.',
            'List the engines, hydraulic circuits and transmissions in your fleet. Our team can assess packaging and supply requirements.',
        ],
        image: '/meteore/application-heavy-duty.webp',
        families: [2, 3, 4],
    },
    maritime: {
        icon: Anchor,
        name: ['Maritime', 'Marine'],
        challenge: [
            'Les moteurs marins et les équipements de bord peuvent avoir des exigences de lubrification spécifiques selon le constructeur et le milieu d’exploitation.',
            'Marine engines and onboard equipment can have specific lubrication requirements depending on the manufacturer and operating environment.',
        ],
        approach: [
            'Transmettez les prescriptions de votre moteur ou équipement à notre équipe pour une étude technique et une confirmation de disponibilité.',
            'Send your engine or equipment requirements to our team for technical review and availability confirmation.',
        ],
        image: '/meteore/engineering.webp',
        families: [],
    },
    energie: {
        icon: Fuel,
        name: ['Énergie', 'Energy'],
        challenge: [
            'Les groupes électrogènes et équipements auxiliaires doivent rester disponibles, parfois après de longues périodes d’arrêt.',
            'Generators and auxiliary equipment must remain ready for use, sometimes after extended downtime.',
        ],
        approach: [
            'Communiquez le modèle, le régime de fonctionnement et la documentation des équipements pour examiner les grades et les fluides requis.',
            'Share equipment models, operating cycles and documentation to review the required grades and fluids.',
        ],
        image: '/meteore/engineering.webp',
        families: [2, 3],
    },
    'garages-ateliers': {
        icon: Wrench,
        name: ['Garages et ateliers', 'Garages and workshops'],
        challenge: [
            'La diversité des véhicules entretenus exige de suivre plusieurs grades, normes et conditionnements.',
            'Servicing a wide range of vehicles requires tracking different grades, standards and pack sizes.',
        ],
        approach: [
            'Organisez vos références selon le parc de vos clients et échangez avec notre équipe sur les commandes professionnelles ou la formation.',
            'Group products around your customers’ vehicles and discuss trade orders or training with our team.',
        ],
        image: '/meteore/atelier.webp',
        families: [1, 2, 4, 5],
    },
} satisfies Record<string, Sector>;

export type SectorId = keyof typeof sectors;

export function findSector(id?: string): Sector | undefined {
    if (!id || !Object.hasOwn(sectors, id)) return undefined;
    return sectors[id as SectorId];
}
