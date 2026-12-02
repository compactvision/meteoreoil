export const navigation = [
    ['/', 'Accueil', 'Home'],
    ['/presentation', 'Qui sommes-nous ?', 'About us'],
    ['/produits', 'Nos produits', 'Products'],
    ['/services', 'Nos services', 'Services'],
    ['/secteurs', 'Nos secteurs d’activité', 'Industries'],
    ['/distributeurs', 'Nos distributeurs', 'Distributors'],
    ['/actualites', 'Actualités', 'News'],
    ['/contact', 'Contact', 'Contact'],
] as const;

export const presentationLinks = [
    ['la-marque', 'La marque', 'The brand'],
    ['philosophie', 'Philosophie', 'Our approach'],
    ['solutions', 'Gamme de solutions', 'Our range'],
    ['pourquoi', 'Pourquoi MÉTÉORE', 'Why MÉTÉORE'],
    ['livraison', 'Livraison', 'Delivery'],
    ['entreprise', 'Notre entreprise', 'Our company'],
] as const;

export type Page =
    | 'home'
    | 'actualites'
    | 'produits'
    | 'produit'
    | 'garantie'
    | 'contact'
    | 'presentation'
    | 'allo-moteur'
    | 'services'
    | 'secteurs'
    | 'distributeurs'
    | 'devenir-distributeur'
    | 'boutique'
    | 'trouver-mon-lubrifiant'
    | 'conseils'
    | 'article'
    | 'professionnels'
    | 'authenticite'
    | 'mentions-legales'
    | 'politique-de-confidentialite';

export function localizedHref(href: string, english: boolean) {
    if (
        !english ||
        !href.startsWith('/') ||
        href.startsWith('//') ||
        /^\/en(?:[/?#]|$)/.test(href)
    )
        return href;
    return `/en${href.replace(/^\/(?=[?#]|$)/, '')}`;
}
