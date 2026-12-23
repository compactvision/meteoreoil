import marketData from '../../data/markets.json';

const countryCodes = marketData.codes.split(' ');

const countryNames = {
    en: new Intl.DisplayNames('en', { type: 'region' }),
    fr: new Intl.DisplayNames('fr', { type: 'region' }),
};

const nameOverrides: Partial<Record<string, { fr: string; en: string }>> = {
    CD: { fr: 'RD Congo', en: 'DR Congo' },
};

function displayName(code: string, language: 'fr' | 'en') {
    return nameOverrides[code]?.[language] ?? countryNames[language].of(code);
}

export function getCountryName(country: string, english: boolean) {
    const code = country.toUpperCase();
    if (!countryCodes.includes(code)) return undefined;
    return displayName(code, english ? 'en' : 'fr');
}

export function getCountries(english: boolean) {
    const language = english ? 'en' : 'fr';
    return countryCodes
        .map((code) => ({
            code,
            name: displayName(code, language) ?? code,
        }))
        .sort((first, second) =>
            first.name.localeCompare(second.name, language),
        );
}

export const exportEmail = marketData.exportEmail;
export const publisherEmail = marketData.publisherEmail;

export function phoneHref(phone: string) {
    return `tel:${phone.replaceAll(' ', '')}`;
}

type SalesPoint = {
    name: string;
    address: string;
    emails?: string[];
    phone?: string;
};

export type MarketStatus = 'active' | 'launching' | 'seeking_partners';

type MarketRecord = {
    label?: string;
    labelEn?: string;
    city?: string;
    emails?: string[];
    address?: string;
    phone?: string;
    status?: string;
    productIds?: number[];
    pointsOfSale?: SalesPoint[];
};

export const marketDirectory: Partial<Record<string, MarketRecord>> =
    marketData.contacts;

export const contactOffices = Object.entries<MarketRecord>(marketData.contacts);
export const internationalOffice = marketData.contacts.FR;
export const congoOffice = marketData.contacts.CD;
