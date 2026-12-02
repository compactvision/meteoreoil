import { usePage } from '@inertiajs/react';
import { ArrowUpRight, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { localizedHref, navigation } from './navigation';
import { PageLink } from './page-link';

function Brand() {
    return (
        <PageLink className="brand" href="/" aria-label="MÉTÉORE">
            <img
                src="/meteore/logo.png"
                alt="MÉTÉORE"
                width="3188"
                height="1262"
            />
            <span className="brand-endorsement">BY OBCITO ÉNERGIES</span>
        </PageLink>
    );
}

export function Header({
    english,
    currentPath,
    onSearch,
}: {
    english: boolean;
    currentPath: string;
    onSearch: (value: string) => void;
}) {
    const { url } = usePage();
    const [searchOpen, setSearchOpen] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [draft, setDraft] = useState('');
    const menu = useRef<HTMLDialogElement>(null);
    const searchButton = useRef<HTMLButtonElement>(null);
    const searchInput = useRef<HTMLInputElement>(null);
    const current =
        url
            .replace(/^https?:\/\/[^/]+/, '')
            .replace(/^\/en(?=\/|[?#]|$)/, '') || '/';
    const alternate = english
        ? current.startsWith('/')
            ? current
            : `/${current}`
        : localizedHref(current, true);

    useEffect(() => {
        const desktop = matchMedia('(min-width: 1024px)');
        function closeOnDesktop(event: MediaQueryListEvent) {
            if (event.matches) menu.current?.close();
        }
        desktop.addEventListener('change', closeOnDesktop);
        return () => desktop.removeEventListener('change', closeOnDesktop);
    }, []);

    useEffect(() => {
        if (searchOpen) searchInput.current?.focus();
    }, [searchOpen]);

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setSearchOpen(false);
        onSearch(draft.trim());
    }

    function links() {
        return navigation.map(([href, fr, en]) => (
            <PageLink
                key={href}
                className="nav-link"
                href={href}
                aria-current={
                    currentPath === href ||
                    (href !== '/' && currentPath.startsWith(`${href}/`))
                        ? 'page'
                        : undefined
                }
                onClick={() => menu.current?.close()}
            >
                {english ? en : fr}
            </PageLink>
        ));
    }

    return (
        <header className="site-header commercial-header">
            <div className="site-width header-row">
                <Brand />
                <nav
                    className="desktop-nav"
                    aria-label={
                        english ? 'Main navigation' : 'Navigation principale'
                    }
                >
                    {links()}
                </nav>
                <div className="header-actions">
                    <PageLink
                        className="header-language"
                        href={alternate}
                        localized={false}
                        aria-label={
                            english
                                ? 'Afficher en français'
                                : 'Switch to English'
                        }
                    >
                        {english ? 'FR' : 'EN'}
                    </PageLink>
                    <button
                        ref={searchButton}
                        className="icon-button search-toggle"
                        type="button"
                        aria-label={
                            english
                                ? 'Search products'
                                : 'Rechercher un produit'
                        }
                        aria-expanded={searchOpen}
                        aria-controls="site-search"
                        onClick={() => setSearchOpen(!searchOpen)}
                    >
                        {searchOpen ? (
                            <X size={18} aria-hidden />
                        ) : (
                            <Search size={18} aria-hidden />
                        )}
                    </button>
                    <button
                        className="icon-button mobile-toggle"
                        type="button"
                        aria-label={english ? 'Open menu' : 'Ouvrir le menu'}
                        aria-expanded={mobileOpen}
                        aria-controls="mobile-menu"
                        aria-haspopup="dialog"
                        onClick={() => {
                            setSearchOpen(false);
                            menu.current?.showModal();
                            setMobileOpen(true);
                        }}
                    >
                        <Menu size={20} aria-hidden />
                    </button>
                </div>
                <div className="header-commerce">
                    <PageLink
                        className="header-partner"
                        href="/devenir-distributeur"
                    >
                        {english
                            ? 'Become a distributor'
                            : 'Devenir distributeur'}
                        <ArrowUpRight size={14} aria-hidden />
                    </PageLink>
                    <PageLink
                        className="button primary header-shop"
                        href="/boutique"
                    >
                        <ShoppingBag size={15} aria-hidden />
                        {english ? 'Shop online' : 'Acheter en ligne'}
                    </PageLink>
                </div>
            </div>
            {searchOpen && (
                <form
                    id="site-search"
                    className="site-width search-row"
                    role="search"
                    onSubmit={submit}
                    onKeyDown={(event) => {
                        if (event.key === 'Escape') {
                            setSearchOpen(false);
                            searchButton.current?.focus();
                        }
                    }}
                >
                    <Search
                        size={18}
                        aria-hidden
                        className="search-field-icon"
                    />
                    <input
                        ref={searchInput}
                        value={draft}
                        onChange={(event) => setDraft(event.target.value)}
                        placeholder={
                            english
                                ? 'Viscosity, standard, product…'
                                : 'Viscosité, norme, produit…'
                        }
                        aria-label={
                            english
                                ? 'Search the catalogue'
                                : 'Rechercher dans le catalogue'
                        }
                    />
                    <button className="button primary" type="submit">
                        {english ? 'Search' : 'Rechercher'}
                    </button>
                </form>
            )}
            <dialog
                id="mobile-menu"
                className="mobile-menu"
                ref={menu}
                aria-label={english ? 'Main menu' : 'Menu principal'}
                onClose={() => setMobileOpen(false)}
            >
                <div className="mobile-menu-layout">
                    <div className="mobile-menu-bar">
                        <div className="site-width header-row">
                            <Brand />
                            <button
                                type="button"
                                className="icon-button menu-close"
                                aria-label={
                                    english ? 'Close menu' : 'Fermer le menu'
                                }
                                onClick={() => menu.current?.close()}
                            >
                                <X size={21} aria-hidden />
                            </button>
                        </div>
                    </div>
                    <div className="site-width mobile-menu-content">
                        <nav
                            className="mobile-menu-links"
                            aria-label={
                                english
                                    ? 'Mobile navigation'
                                    : 'Navigation mobile'
                            }
                        >
                            {links()}
                        </nav>
                        <div className="mobile-menu-footer">
                            <PageLink
                                href="/boutique"
                                onClick={() => menu.current?.close()}
                            >
                                {english ? 'Shop online' : 'Acheter en ligne'}
                            </PageLink>
                            <PageLink
                                href="/devenir-distributeur"
                                onClick={() => menu.current?.close()}
                            >
                                {english
                                    ? 'Become a distributor'
                                    : 'Devenir distributeur'}
                            </PageLink>
                        </div>
                    </div>
                </div>
            </dialog>
        </header>
    );
}
