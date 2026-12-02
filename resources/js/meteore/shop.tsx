import { usePage } from '@inertiajs/react';
import { Box, MessageCircle, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import '../../css/shop.css';
import { englishFilters, filters, products, type Product } from './catalog';
import { getCountries } from './markets';
import { PageLink } from './page-link';
import { PageHero } from './pages';
import { PrivacyNotice } from './privacy';

type Pack = 'unit' | 'carton' | 'drum' | 'pallet';
type OrderLine = {
    productId: number;
    size: number;
    pack: Pack;
    quantity: number;
};

const storageKey = 'meteore-order-cart';
const lineLimit = 50;
const quantityLimit = 10_000;

const packLabels = {
    unit: ['Bidon', 'Container'],
    carton: ['Carton', 'Case'],
    drum: ['Fût', 'Drum'],
    pallet: ['Palette', 'Pallet'],
} as const;

const paymentLabels = {
    confirm: ['À confirmer avec l’équipe', 'Confirm with the team'],
    card: ['Carte Visa ou Mastercard', 'Visa or Mastercard'],
    bank_transfer: ['Virement bancaire', 'Bank transfer'],
    mobile_money: ['Mobile Money', 'Mobile money'],
    wave: ['Wave', 'Wave'],
    orange_money: ['Orange Money', 'Orange Money'],
    mpesa: ['M-Pesa', 'M-Pesa'],
} as const;
type Payment = keyof typeof paymentLabels;

const localPayment: Record<string, Payment[]> = {
    SN: ['wave', 'orange_money'],
    CI: ['wave', 'orange_money'],
    CD: ['mpesa', 'orange_money'],
    KE: ['mpesa'],
};

const currencyMarkets: Record<string, string[]> = {
    EUR: [
        'AT',
        'BE',
        'CY',
        'DE',
        'EE',
        'ES',
        'FI',
        'FR',
        'GR',
        'HR',
        'IE',
        'IT',
        'LT',
        'LU',
        'LV',
        'MT',
        'NL',
        'PT',
        'RE',
        'SI',
        'SK',
    ],
    XOF: ['BJ', 'BF', 'CI', 'GW', 'ML', 'NE', 'SN', 'TG'],
    XAF: ['CF', 'CG', 'CM', 'GA', 'GQ', 'TD'],
    CDF: ['CD'],
    USD: ['US'],
    CAD: ['CA'],
    GBP: ['GB'],
    CHF: ['CH'],
    AUD: ['AU'],
    BRL: ['BR'],
    CNY: ['CN'],
    INR: ['IN'],
    JPY: ['JP'],
    KES: ['KE'],
    MXN: ['MX'],
    NGN: ['NG'],
    ZAR: ['ZA'],
};

const featuredCurrencies = ['EUR', 'USD', 'XOF', 'XAF', 'CDF'];
const currencyCodes =
    Intl.supportedValuesOf?.('currency') ?? Object.keys(currencyMarkets);
const currencyOptions = [
    ...featuredCurrencies,
    ...currencyCodes.filter((code) => !featuredCurrencies.includes(code)),
];

function defaultCurrency(country: string) {
    return (
        Object.keys(currencyMarkets).find((currency) =>
            currencyMarkets[currency].includes(country),
        ) ?? ''
    );
}

function availablePacks(size: number): Pack[] {
    return size === 210 ? ['drum', 'pallet'] : ['unit', 'carton', 'pallet'];
}

function lineKey({ productId, size, pack }: OrderLine) {
    return `${productId}-${size}-${pack}`;
}

function productName(product: Product) {
    return product.code ? `${product.name} · ${product.code}` : product.name;
}

function readCart(): OrderLine[] {
    try {
        const lines: unknown = JSON.parse(
            localStorage.getItem(storageKey) ?? '[]',
        );
        if (!Array.isArray(lines)) return [];

        const uniqueLines = new Map<string, OrderLine>();
        for (const line of lines as OrderLine[]) {
            if (
                line &&
                products
                    .find(({ id }) => id === line.productId)
                    ?.sizes.includes(line.size) &&
                availablePacks(line.size).includes(line.pack) &&
                Number.isInteger(line.quantity) &&
                line.quantity > 0 &&
                line.quantity <= quantityLimit
            ) {
                const { productId, size, pack, quantity } = line;
                uniqueLines.set(lineKey(line), {
                    productId,
                    size,
                    pack,
                    quantity,
                });
            }
        }

        return [...uniqueLines.values()].slice(0, lineLimit);
    } catch {
        return [];
    }
}

export function ShopPage({
    english,
    onQuote,
    whatsappUrl,
}: {
    english: boolean;
    onQuote: () => void;
    whatsappUrl?: string | null;
}) {
    const t = (fr: string, en: string) => (english ? en : fr);
    const language = english ? 1 : 0;
    const { url } = usePage();
    const query = new URLSearchParams(url.split('?')[1]?.split('#')[0] ?? '');
    const countries = getCountries(english);
    const [country, setCountry] = useState(
        () =>
            countries.find(({ code }) => code === query.get('pays'))?.code ??
            '',
    );
    const [currency, setCurrency] = useState(() => defaultCurrency(country));
    const [payment, setPayment] = useState<Payment>('confirm');
    const [productId, setProductId] = useState(
        () =>
            products.find(({ id }) => id === Number(query.get('produit')))
                ?.id ?? 0,
    );
    const [size, setSize] = useState(5);
    const [pack, setPack] = useState<Pack>('unit');
    const [lines, setLines] = useState(readCart);
    const [cartStatus, setCartStatus] = useState('');
    const [sending, setSending] = useState(false);
    const [failure, setFailure] = useState(false);
    const [reference, setReference] = useState<number>();
    const lastRequest = useRef<{ payload: string; key: string }>(null);
    const product = products.find(({ id }) => id === productId);
    const familyNames = english ? englishFilters : filters;
    const paymentOptions: Payment[] = [
        'confirm',
        'card',
        'bank_transfer',
        ...(localPayment[country] ?? ['mobile_money']),
    ];

    useEffect(() => {
        try {
            localStorage.setItem(storageKey, JSON.stringify(lines));
        } catch {
            // The cart remains usable when storage is unavailable.
        }
    }, [lines]);

    function addLine(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (!product) return;

        const line = { productId, size, pack, quantity: 1 };
        const key = lineKey(line);
        const existing = lines.find((item) => lineKey(item) === key);
        if (
            (!existing && lines.length >= lineLimit) ||
            existing?.quantity === quantityLimit
        ) {
            setCartStatus(
                t(
                    'La limite du panier est atteinte pour cette commande.',
                    'This order has reached the cart limit.',
                ),
            );
            return;
        }

        setLines(
            existing
                ? lines.map((item) =>
                      lineKey(item) === key
                          ? { ...item, quantity: item.quantity + 1 }
                          : item,
                  )
                : [...lines, line],
        );
        setCartStatus(
            t(
                `${product.name} ajouté au panier.`,
                `${product.name} added to your cart.`,
            ),
        );
        setReference(undefined);
        setFailure(false);
    }

    async function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (!lines.length || sending) return;

        const form = event.currentTarget;
        const details = { ...Object.fromEntries(new FormData(form)), lines };
        const payload = JSON.stringify(details);
        setSending(true);
        setFailure(false);
        setReference(undefined);

        try {
            if (lastRequest.current?.payload !== payload) {
                lastRequest.current = { payload, key: crypto.randomUUID() };
            }

            const response = await fetch('/commandes', {
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN':
                        document.querySelector<HTMLMetaElement>(
                            'meta[name="csrf-token"]',
                        )?.content ?? '',
                },
                body: JSON.stringify({
                    ...details,
                    request_key: lastRequest.current.key,
                }),
            });
            if (!response.ok) throw new Error('Order request failed');

            const result = (await response.json()) as { id?: number };
            if (!result.id) throw new Error('Missing order request reference');

            setReference(result.id);
            form.reset();
            setPayment('confirm');
            setLines([]);
            lastRequest.current = null;
        } catch {
            setFailure(true);
        } finally {
            setSending(false);
        }
    }

    return (
        <main className="meteore-shop">
            <PageHero
                title={t('Acheter en ligne', 'Shop online')}
                intro={t(
                    'Composez votre commande de lubrifiants MÉTÉORE. Nous confirmons le stock, les tarifs et les modalités de remise pour votre destination.',
                    'Build your MÉTÉORE lubricant order. We confirm stock, pricing and fulfilment for your destination.',
                )}
                image="/meteore/atelier.webp"
            >
                <a className="button primary" href="#commande">
                    <ShoppingBag size={17} aria-hidden />{' '}
                    {t('Préparer ma commande', 'Build my order')}
                </a>
                <button
                    type="button"
                    className="button page-masthead-secondary"
                    onClick={onQuote}
                >
                    {t(
                        'Demander un devis professionnel',
                        'Request a business quote',
                    )}
                </button>
            </PageHero>

            <section
                className="section-band"
                id="commande"
                aria-labelledby="shop-heading"
            >
                <div className="site-width shop-layout">
                    <section
                        className="shop-card"
                        aria-labelledby="shop-heading"
                    >
                        <h2 id="shop-heading">
                            {t('Votre panier', 'Your cart')}
                        </h2>
                        <form className="shop-picker" onSubmit={addLine}>
                            <fieldset
                                className="shop-fields"
                                disabled={sending}
                            >
                                <label className="shop-full">
                                    {t('Produit', 'Product')}
                                    <select
                                        value={productId || ''}
                                        onChange={(event) => {
                                            const next = Number(
                                                event.target.value,
                                            );
                                            setProductId(next);
                                            if (
                                                !products
                                                    .find(
                                                        ({ id }) => id === next,
                                                    )
                                                    ?.sizes.includes(size)
                                            )
                                                setSize(5);
                                        }}
                                        required
                                    >
                                        <option value="" disabled>
                                            {t(
                                                'Sélectionner un produit',
                                                'Select a product',
                                            )}
                                        </option>
                                        {familyNames
                                            .slice(1)
                                            .map((family, index) => (
                                                <optgroup
                                                    key={family}
                                                    label={family}
                                                >
                                                    {products
                                                        .filter(
                                                            ({ category }) =>
                                                                category ===
                                                                index + 1,
                                                        )
                                                        .map((item) => (
                                                            <option
                                                                key={item.id}
                                                                value={item.id}
                                                            >
                                                                {productName(
                                                                    item,
                                                                )}
                                                            </option>
                                                        ))}
                                                </optgroup>
                                            ))}
                                    </select>
                                </label>
                                <label>
                                    {t('Volume unitaire', 'Container size')}
                                    <select
                                        value={size}
                                        onChange={(event) => {
                                            const next = Number(
                                                event.target.value,
                                            );
                                            setSize(next);
                                            if (
                                                !availablePacks(next).includes(
                                                    pack,
                                                )
                                            )
                                                setPack(
                                                    availablePacks(next)[0],
                                                );
                                        }}
                                    >
                                        {(product?.sizes ?? [5]).map(
                                            (value) => (
                                                <option
                                                    key={value}
                                                    value={value}
                                                >
                                                    {value} L
                                                </option>
                                            ),
                                        )}
                                    </select>
                                </label>
                                <label>
                                    {t('Conditionnement', 'Packaging')}
                                    <select
                                        value={pack}
                                        onChange={(event) =>
                                            setPack(event.target.value as Pack)
                                        }
                                    >
                                        {availablePacks(size).map((value) => (
                                            <option key={value} value={value}>
                                                {packLabels[value][language]}
                                            </option>
                                        ))}
                                    </select>
                                </label>
                                <button
                                    className="button secondary shop-full"
                                    type="submit"
                                >
                                    <Plus size={16} aria-hidden />{' '}
                                    {t('Ajouter au panier', 'Add to cart')}
                                </button>
                            </fieldset>
                        </form>
                        <p className="shop-cart-status" role="status">
                            {cartStatus}
                        </p>
                        {lines.length === 0 ? (
                            <div className="shop-empty">
                                <p>
                                    <ShoppingBag size={19} aria-hidden />{' '}
                                    {t(
                                        'Votre panier est vide.',
                                        'Your cart is empty.',
                                    )}
                                </p>
                                <PageLink
                                    className="text-link"
                                    href="/produits#gamme"
                                >
                                    {t(
                                        'Voir le catalogue',
                                        'Browse the catalogue',
                                    )}
                                </PageLink>
                            </div>
                        ) : (
                            <ul
                                className="shop-lines"
                                aria-label={t(
                                    'Produits du panier',
                                    'Items in your cart',
                                )}
                            >
                                {lines.map((line) => {
                                    const item = products.find(
                                        ({ id }) => id === line.productId,
                                    )!;
                                    const key = lineKey(line);
                                    const [photo] =
                                        item.photos.find(
                                            ([, caption]) =>
                                                !caption.includes(
                                                    'illustration',
                                                ),
                                        ) ?? item.photos[0];
                                    return (
                                        <li key={key}>
                                            <img
                                                src={`/meteore/produits/${photo}.webp`}
                                                alt=""
                                                width="58"
                                                height="62"
                                                loading="lazy"
                                            />
                                            <div>
                                                <strong>
                                                    {productName(item)}
                                                </strong>
                                                <p>
                                                    {familyNames[item.category]}
                                                </p>
                                                <p>
                                                    {
                                                        packLabels[line.pack][
                                                            language
                                                        ]
                                                    }{' '}
                                                    · {line.size} L
                                                </p>
                                            </div>
                                            <label>
                                                {t('Quantité', 'Quantity')}
                                                <input
                                                    aria-label={`${t('Quantité', 'Quantity')} ${item.name} ${line.size} L (${packLabels[line.pack][language]})`}
                                                    type="number"
                                                    min="1"
                                                    max={quantityLimit}
                                                    step="1"
                                                    value={line.quantity || ''}
                                                    disabled={sending}
                                                    onChange={(event) => {
                                                        const quantity = Number(
                                                            event.target.value,
                                                        );
                                                        if (
                                                            Number.isInteger(
                                                                quantity,
                                                            ) &&
                                                            quantity >= 0 &&
                                                            quantity <=
                                                                quantityLimit
                                                        ) {
                                                            setLines(
                                                                lines.map(
                                                                    (entry) =>
                                                                        lineKey(
                                                                            entry,
                                                                        ) ===
                                                                        key
                                                                            ? {
                                                                                  ...entry,
                                                                                  quantity,
                                                                              }
                                                                            : entry,
                                                                ),
                                                            );
                                                        }
                                                    }}
                                                    onBlur={() => {
                                                        if (line.quantity === 0)
                                                            setLines(
                                                                lines.map(
                                                                    (entry) =>
                                                                        lineKey(
                                                                            entry,
                                                                        ) ===
                                                                        key
                                                                            ? {
                                                                                  ...entry,
                                                                                  quantity: 1,
                                                                              }
                                                                            : entry,
                                                                ),
                                                            );
                                                    }}
                                                />
                                            </label>
                                            <button
                                                type="button"
                                                className="shop-remove"
                                                aria-label={`${t('Retirer', 'Remove')} ${item.name} ${line.size} L (${packLabels[line.pack][language]})`}
                                                disabled={sending}
                                                onClick={() => {
                                                    setLines(
                                                        lines.filter(
                                                            (entry) =>
                                                                lineKey(
                                                                    entry,
                                                                ) !== key,
                                                        ),
                                                    );
                                                    setCartStatus(
                                                        t(
                                                            `${item.name} retiré du panier.`,
                                                            `${item.name} removed from your cart.`,
                                                        ),
                                                    );
                                                }}
                                            >
                                                <Trash2 size={17} aria-hidden />
                                            </button>
                                        </li>
                                    );
                                })}
                            </ul>
                        )}
                        <div className="shop-business">
                            <Box size={21} aria-hidden />
                            <div>
                                <h3>{t('Achats en gros', 'Bulk orders')}</h3>
                                <p>
                                    {t(
                                        'Cartons, fûts et palettes. Pour les flottes, ateliers et revendeurs, demandez vos conditions professionnelles.',
                                        'Cases, drums and pallets. Fleets, workshops and resellers can request business terms.',
                                    )}
                                </p>
                                <button
                                    className="text-link"
                                    type="button"
                                    onClick={onQuote}
                                >
                                    {t(
                                        'Préparer un devis professionnel',
                                        'Build a business quote',
                                    )}
                                </button>
                            </div>
                        </div>
                    </section>

                    <section
                        className="shop-card"
                        aria-labelledby="checkout-heading"
                    >
                        <h2 id="checkout-heading">
                            {t('Marché et livraison', 'Market and fulfilment')}
                        </h2>
                        <p className="shop-intro">
                            {t(
                                'Les frais de livraison ou le point de retrait, le tarif et les moyens de paiement sont confirmés par l’équipe commerciale selon votre destination.',
                                'Our sales team confirms delivery prices or pickup locations, product pricing and payment options for your destination.',
                            )}
                        </p>
                        <form onSubmit={submit}>
                            <fieldset
                                className="shop-fields"
                                disabled={sending}
                            >
                                <label>
                                    {t(
                                        'Pays de destination',
                                        'Destination country',
                                    )}
                                    <select
                                        name="country"
                                        value={country}
                                        onChange={(event) => {
                                            const next = event.target.value;
                                            setCountry(next);
                                            setCurrency(defaultCurrency(next));
                                            setPayment('confirm');
                                        }}
                                        autoComplete="country"
                                        required
                                    >
                                        <option value="" disabled>
                                            {t(
                                                'Choisir le pays',
                                                'Select a country',
                                            )}
                                        </option>
                                        {countries.map(({ code, name }) => (
                                            <option key={code} value={code}>
                                                {name}
                                            </option>
                                        ))}
                                    </select>
                                </label>
                                <label>
                                    {t(
                                        'Devise souhaitée',
                                        'Preferred currency',
                                    )}
                                    <select
                                        name="currency"
                                        value={currency}
                                        onChange={(event) =>
                                            setCurrency(event.target.value)
                                        }
                                        required
                                    >
                                        <option value="" disabled>
                                            {t(
                                                'Choisir la devise',
                                                'Select a currency',
                                            )}
                                        </option>
                                        {currencyOptions.map((code) => (
                                            <option key={code} value={code}>
                                                {code === 'XOF' ||
                                                code === 'XAF'
                                                    ? `FCFA (${code})`
                                                    : code}
                                            </option>
                                        ))}
                                    </select>
                                </label>
                                <label>
                                    {t('Ville', 'City')}
                                    <input
                                        name="city"
                                        autoComplete="address-level2"
                                        maxLength={150}
                                        required
                                    />
                                </label>
                                <label>
                                    {t(
                                        'Code postal (facultatif)',
                                        'Postal code (optional)',
                                    )}
                                    <input
                                        name="postal_code"
                                        autoComplete="postal-code"
                                        maxLength={24}
                                    />
                                </label>
                                <label>
                                    {t('Mode de remise', 'Fulfilment method')}
                                    <select
                                        name="fulfillment"
                                        defaultValue="delivery"
                                        required
                                    >
                                        <option value="delivery">
                                            {t(
                                                'Livraison dans ma zone',
                                                'Delivery to my area',
                                            )}
                                        </option>
                                        <option value="pickup">
                                            {t(
                                                'Retrait chez un partenaire',
                                                'Pickup from a partner',
                                            )}
                                        </option>
                                    </select>
                                </label>
                                <label>
                                    {t(
                                        'Préférence de paiement',
                                        'Payment preference',
                                    )}
                                    <select
                                        name="payment"
                                        value={payment}
                                        onChange={(event) =>
                                            setPayment(
                                                event.target.value as Payment,
                                            )
                                        }
                                        required
                                    >
                                        {paymentOptions.map((value) => (
                                            <option key={value} value={value}>
                                                {paymentLabels[value][language]}
                                            </option>
                                        ))}
                                    </select>
                                </label>
                                <label>
                                    {t('Nom complet', 'Full name')}
                                    <input
                                        name="name"
                                        autoComplete="name"
                                        maxLength={150}
                                        required
                                    />
                                </label>
                                <label>
                                    {t(
                                        'Société (facultatif)',
                                        'Company (optional)',
                                    )}
                                    <input
                                        name="company"
                                        autoComplete="organization"
                                        maxLength={150}
                                    />
                                </label>
                                <label>
                                    {t('Adresse e-mail', 'Email address')}
                                    <input
                                        name="email"
                                        type="email"
                                        autoComplete="email"
                                        maxLength={254}
                                        required
                                    />
                                </label>
                                <label>
                                    {t(
                                        'Téléphone (facultatif)',
                                        'Telephone (optional)',
                                    )}
                                    <input
                                        name="phone"
                                        type="tel"
                                        autoComplete="tel"
                                        maxLength={50}
                                    />
                                </label>
                                <label className="shop-full">
                                    {t(
                                        'Précisions (facultatif)',
                                        'Additional information (optional)',
                                    )}
                                    <textarea
                                        name="message"
                                        rows={3}
                                        maxLength={2000}
                                    />
                                </label>
                                <button
                                    type="submit"
                                    className="button primary shop-full"
                                    disabled={
                                        !lines.length ||
                                        lines.some(
                                            ({ quantity }) => quantity === 0,
                                        )
                                    }
                                >
                                    {sending
                                        ? t('Envoi en cours…', 'Submitting…')
                                        : t(
                                              'Envoyer ma commande',
                                              'Submit my order',
                                          )}
                                </button>
                            </fieldset>
                            <PrivacyNotice english={english} />
                            <p className="shop-payment-note">
                                {t(
                                    'Le paiement intervient après confirmation de la commande.',
                                    'Payment takes place after we confirm your order.',
                                )}
                            </p>
                            {failure && (
                                <p className="shop-feedback" role="alert">
                                    {t(
                                        'La commande n’a pas pu être enregistrée. Vérifiez vos coordonnées et réessayez.',
                                        'We could not save your order. Check your details and try again.',
                                    )}
                                </p>
                            )}
                            {reference && (
                                <p className="shop-feedback" role="status">
                                    {t(
                                        `Demande de commande nº ${reference} enregistrée. L’équipe reviendra vers vous pour confirmer les modalités.`,
                                        `Order request #${reference} received. The team will contact you to confirm the details.`,
                                    )}
                                </p>
                            )}
                        </form>
                        {whatsappUrl ? (
                            <a
                                className="text-link shop-support"
                                href={whatsappUrl}
                            >
                                <MessageCircle size={17} aria-hidden />{' '}
                                {t(
                                    'Assistance sur WhatsApp',
                                    'WhatsApp support',
                                )}
                            </a>
                        ) : (
                            <PageLink
                                className="text-link shop-support"
                                href="/contact"
                            >
                                <MessageCircle size={17} aria-hidden />{' '}
                                {t(
                                    'Contacter l’équipe commerciale',
                                    'Contact the sales team',
                                )}
                            </PageLink>
                        )}
                    </section>
                </div>
            </section>
        </main>
    );
}
