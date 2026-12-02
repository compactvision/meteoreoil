import { ShoppingBag, Trash2, X } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { products, type Product } from './catalog';
import { PageLink } from './page-link';
import { PrivacyNotice } from './privacy';

export type QuoteLine = {
    productId: number;
    size: number;
    pack: 'bidons' | 'cartons' | 'futs';
    quantity: number;
};

const storageKey = 'meteore-quote';
const packLabels = {
    bidons: ['Bidons', 'Containers'],
    cartons: ['Cartons', 'Cases'],
    futs: ['Fûts 210 L', '210 L drums'],
} as const;

function findProduct(id: number) {
    return products.find((product) => product.id === id);
}

function readQuote(): QuoteLine[] {
    try {
        const stored: unknown = JSON.parse(
            localStorage.getItem(storageKey) ?? '[]',
        );
        if (!Array.isArray(stored)) return [];
        return stored.filter(
            (line): line is QuoteLine =>
                line &&
                findProduct(line.productId)?.sizes.includes(line.size) &&
                ['bidons', 'cartons', 'futs'].includes(line.pack) &&
                Number.isInteger(line.quantity) &&
                line.quantity > 0 &&
                line.quantity <= 10000,
        );
    } catch {
        return [];
    }
}

function volume(line: QuoteLine) {
    return line.quantity * line.size;
}

export function useQuote() {
    const [lines, setLines] = useState<QuoteLine[]>(readQuote);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        try {
            localStorage.setItem(storageKey, JSON.stringify(lines));
        } catch {
            // The quote remains usable when storage is unavailable.
        }
    }, [lines]);

    function add(product: Product) {
        setLines((previous) =>
            previous.some((line) => line.productId === product.id)
                ? previous
                : [
                      ...previous,
                      {
                          productId: product.id,
                          size: product.sizes.includes(5)
                              ? 5
                              : product.sizes[0],
                          pack: 'bidons',
                          quantity: 1,
                      },
                  ],
        );
        setOpen(true);
    }

    return { lines, setLines, open, setOpen, add };
}

type QuoteProps = ReturnType<typeof useQuote>;

export function Quote({
    lines,
    setLines,
    open,
    setOpen,
    english = false,
    hideTrigger = false,
}: QuoteProps & { english?: boolean; hideTrigger?: boolean }) {
    const t = (fr: string, en: string) => (english ? en : fr);
    const panel = useRef<HTMLDialogElement>(null);
    const [sending, setSending] = useState(false);
    const [status, setStatus] = useState('');
    const [error, setError] = useState(false);
    const total = lines.reduce((sum, line) => sum + volume(line), 0);

    useEffect(() => {
        const dialog = panel.current;
        if (!dialog) return;
        if (open) {
            if (!dialog.open) dialog.showModal();
            const previousOverflow = document.body.style.overflow;
            document.body.style.overflow = 'hidden';
            return () => {
                document.body.style.overflow = previousOverflow;
            };
        }
        if (dialog.open) dialog.close();
    }, [open]);

    function update(id: number, changes: Partial<QuoteLine>) {
        setLines((previous) =>
            previous.map((line) =>
                line.productId === id ? { ...line, ...changes } : line,
            ),
        );
    }

    async function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (!lines.length || sending) return;

        const form = event.currentTarget;
        setSending(true);
        setStatus('');
        setError(false);
        try {
            const response = await fetch('/devis', {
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
                    ...Object.fromEntries(new FormData(form)),
                    lines,
                }),
            });
            if (!response.ok) {
                setError(true);
                setStatus(
                    response.status === 422
                        ? t(
                              'Vérifiez vos coordonnées et les produits de votre devis.',
                              'Check your contact details and the items in your quote.',
                          )
                        : t(
                              'La demande n’a pas pu être enregistrée. Réessayez.',
                              'Your request could not be saved. Try again.',
                          ),
                );
                return;
            }
            form.reset();
            setLines([]);
            setStatus(
                t(
                    'Votre demande de devis a été enregistrée.',
                    'Your quote request was saved.',
                ),
            );
        } catch {
            setError(true);
            setStatus(
                t(
                    'La connexion a été interrompue. Réessayez.',
                    'The connection was interrupted. Try again.',
                ),
            );
        } finally {
            setSending(false);
        }
    }

    return (
        <>
            {!hideTrigger && (
                <button
                    type="button"
                    className="button primary quote-trigger"
                    onClick={() => setOpen(true)}
                >
                    <ShoppingBag size={16} aria-hidden /> {t('Devis', 'Quote')}{' '}
                    ({lines.length})
                </button>
            )}
            <dialog
                className="quote-panel"
                ref={panel}
                aria-labelledby="quote-title"
                onClose={() => setOpen(false)}
                onClick={(event) => {
                    if (event.target === event.currentTarget) setOpen(false);
                }}
            >
                <div className="quote-content">
                    <button
                        type="button"
                        className="close-quote"
                        aria-label={t('Fermer le devis', 'Close quote')}
                        onClick={() => setOpen(false)}
                    >
                        <X size={16} aria-hidden />
                    </button>
                    <h2 id="quote-title">
                        {t('Demande de devis', 'Request a quote')}
                    </h2>
                    {status && (
                        <p
                            role={error ? 'alert' : 'status'}
                            className={error ? 'quote-error' : 'quote-success'}
                        >
                            {status}
                        </p>
                    )}
                    {!lines.length && !status && (
                        <p className="quote-empty">
                            {t('Votre devis est vide.', 'Your quote is empty.')}{' '}
                            <PageLink
                                className="text-link"
                                href="/produits#gamme"
                                onClick={() => setOpen(false)}
                            >
                                {t('Voir le catalogue', 'Browse the catalogue')}
                            </PageLink>
                        </p>
                    )}
                    <form onSubmit={submit} hidden={!lines.length}>
                        <fieldset disabled={sending}>
                            {lines.map((line) => {
                                const product = findProduct(line.productId)!;
                                return (
                                    <div
                                        className="quote-line"
                                        key={product.id}
                                    >
                                        <button
                                            type="button"
                                            className="remove-line"
                                            aria-label={t(
                                                `Retirer ${product.name}`,
                                                `Remove ${product.name}`,
                                            )}
                                            onClick={() =>
                                                setLines((previous) =>
                                                    previous.filter(
                                                        (item) =>
                                                            item.productId !==
                                                            product.id,
                                                    ),
                                                )
                                            }
                                        >
                                            <Trash2 size={15} aria-hidden />
                                        </button>
                                        <strong>{product.name}</strong>
                                        <p className="quote-grade">
                                            {product.grade}
                                        </p>
                                        <div className="quote-sizes">
                                            {product.sizes.map((size) => (
                                                <button
                                                    key={size}
                                                    type="button"
                                                    aria-pressed={
                                                        size === line.size
                                                    }
                                                    onClick={() =>
                                                        update(product.id, {
                                                            size,
                                                        })
                                                    }
                                                >
                                                    {size} L
                                                </button>
                                            ))}
                                        </div>
                                        <div className="quote-amount">
                                            <select
                                                aria-label={t(
                                                    `Conditionnement de ${product.name}`,
                                                    `Packaging for ${product.name}`,
                                                )}
                                                value={line.pack}
                                                onChange={(event) =>
                                                    update(product.id, {
                                                        pack: event.target
                                                            .value as QuoteLine['pack'],
                                                    })
                                                }
                                            >
                                                {Object.entries(packLabels).map(
                                                    ([value, label]) => (
                                                        <option
                                                            key={value}
                                                            value={value}
                                                        >
                                                            {
                                                                label[
                                                                    english
                                                                        ? 1
                                                                        : 0
                                                                ]
                                                            }
                                                        </option>
                                                    ),
                                                )}
                                            </select>
                                            <input
                                                aria-label={t(
                                                    `Quantité de ${product.name}`,
                                                    `Quantity of ${product.name}`,
                                                )}
                                                type="number"
                                                min="1"
                                                max="10000"
                                                value={line.quantity || ''}
                                                required
                                                onChange={(event) =>
                                                    update(product.id, {
                                                        quantity: Number(
                                                            event.target.value,
                                                        ),
                                                    })
                                                }
                                            />
                                        </div>
                                        <p className="quote-volume">
                                            {t('Volume', 'Volume')} ·{' '}
                                            {volume(line)} L
                                        </p>
                                    </div>
                                );
                            })}
                            <p className="quote-total">
                                {t('Volume total', 'Total volume')} ·{' '}
                                <strong>{total} L</strong>
                            </p>
                            <div className="quote-fields">
                                <input
                                    name="name"
                                    placeholder={t('Nom complet', 'Full name')}
                                    aria-label={t('Nom complet', 'Full name')}
                                    autoComplete="name"
                                    maxLength={150}
                                    required
                                />
                                <input
                                    name="company"
                                    placeholder={t('Société', 'Company')}
                                    aria-label={t('Société', 'Company')}
                                    autoComplete="organization"
                                    maxLength={150}
                                />
                                <input
                                    name="email"
                                    type="email"
                                    placeholder={t('E-mail', 'Email')}
                                    aria-label={t('E-mail', 'Email')}
                                    autoComplete="email"
                                    maxLength={254}
                                    required
                                />
                                <input
                                    name="phone"
                                    type="tel"
                                    placeholder={t('Téléphone', 'Phone')}
                                    aria-label={t('Téléphone', 'Phone')}
                                    autoComplete="tel"
                                    maxLength={50}
                                />
                                <input
                                    name="country"
                                    placeholder={t(
                                        'Pays de livraison',
                                        'Delivery country',
                                    )}
                                    aria-label={t(
                                        'Pays de livraison',
                                        'Delivery country',
                                    )}
                                    autoComplete="country-name"
                                    maxLength={100}
                                />
                                <textarea
                                    name="message"
                                    placeholder={t(
                                        'Message (facultatif)',
                                        'Message (optional)',
                                    )}
                                    aria-label={t(
                                        'Message (facultatif)',
                                        'Message (optional)',
                                    )}
                                    maxLength={5000}
                                    rows={2}
                                />
                            </div>
                            <PrivacyNotice english={english} />
                            <button type="submit" className="quote-submit">
                                {sending
                                    ? t('Envoi en cours…', 'Submitting…')
                                    : t('Envoyer la demande', 'Submit request')}
                            </button>
                        </fieldset>
                    </form>
                </div>
            </dialog>
        </>
    );
}
