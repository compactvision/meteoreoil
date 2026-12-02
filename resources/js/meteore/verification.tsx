import { ScanLine } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { PageLink } from './page-link';
import { PageHero } from './pages';

type Result =
    | { status: 'unknown' }
    | {
          status: 'registered' | 'previously_checked';
          product: string;
          batch: string;
      };

export function VerificationPage({ english }: { english: boolean }) {
    const field = useRef<HTMLInputElement>(null);
    const [sending, setSending] = useState(false);
    const [result, setResult] = useState<Result>();
    const [error, setError] = useState('');

    useEffect(() => {
        const code = new URLSearchParams(location.hash.slice(1)).get('code');
        if (field.current && code && /^[a-f0-9]{32}$/i.test(code))
            field.current.value = code;
    }, []);

    async function verify(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (sending) return;
        const code = field.current?.value.replace(/[\s-]+/g, '') ?? '';
        setResult(undefined);
        setError('');
        if (!/^[a-f0-9]{32}$/i.test(code)) {
            setError(
                english
                    ? 'Enter the 32-character code printed on the label.'
                    : 'Saisissez le code de 32 caractères imprimé sur l’étiquette.',
            );
            return;
        }
        setSending(true);
        try {
            const response = await fetch('/verification-produit', {
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN':
                        document.querySelector<HTMLMetaElement>(
                            'meta[name="csrf-token"]',
                        )?.content ?? '',
                },
                body: JSON.stringify({ code }),
            });
            if (!response.ok) throw new Error();
            setResult((await response.json()) as Result);
        } catch {
            setError(
                english
                    ? 'Verification is unavailable. Please try again.'
                    : 'La vérification est indisponible. Réessayez.',
            );
        } finally {
            setSending(false);
        }
    }

    return (
        <main>
            <PageHero
                title={
                    english
                        ? 'Verify a MÉTÉORE product'
                        : 'Vérifier un produit MÉTÉORE'
                }
                intro={
                    english
                        ? 'Scan the QR code on a participating product or enter the code from its label.'
                        : 'Scannez le QR code figurant sur un produit équipé ou saisissez le code de son étiquette.'
                }
            />
            <section className="section-band">
                <div className="site-width commercial-story">
                    <div>
                        <h2>
                            {english
                                ? 'Traceability code'
                                : 'Code de traçabilité'}
                        </h2>
                        <p>
                            {english
                                ? 'Compare the reference and batch shown here with your label. Contact us if anything differs.'
                                : 'Comparez la référence et le lot affichés avec ceux de votre étiquette. Contactez-nous en cas d’écart.'}
                        </p>
                    </div>
                    <div>
                        <form
                            className="verification-form"
                            onSubmit={(event) => void verify(event)}
                        >
                            <label htmlFor="product-code">
                                {english ? 'Product code' : 'Code du produit'}
                            </label>
                            <input
                                id="product-code"
                                name="code"
                                ref={field}
                                autoComplete="off"
                                maxLength={64}
                                required
                            />
                            <button
                                className="button primary"
                                type="submit"
                                disabled={sending}
                            >
                                <ScanLine size={17} aria-hidden />
                                {sending
                                    ? english
                                        ? 'Checking…'
                                        : 'Vérification…'
                                    : english
                                      ? 'Verify code'
                                      : 'Vérifier le code'}
                            </button>
                        </form>
                        {error && (
                            <p className="verification-result" role="alert">
                                {error}
                            </p>
                        )}
                        {result && (
                            <div className="verification-result" role="status">
                                {result.status === 'unknown' ? (
                                    <p>
                                        {english
                                            ? 'This code was not found. Check the code or contact MÉTÉORE with a photo of the label.'
                                            : 'Ce code est introuvable. Vérifiez la saisie ou contactez MÉTÉORE avec une photo de l’étiquette.'}
                                    </p>
                                ) : (
                                    <>
                                        <strong>
                                            {result.status === 'registered'
                                                ? english
                                                    ? 'Registered code'
                                                    : 'Code enregistré'
                                                : english
                                                  ? 'Code already checked. Ask the team if you have any doubts.'
                                                  : 'Ce code a déjà été vérifié. En cas de doute, contactez l’équipe.'}
                                        </strong>
                                        <p>
                                            MÉTÉORE {result.product} ·{' '}
                                            {english ? 'Batch' : 'Lot'}{' '}
                                            {result.batch}
                                        </p>
                                    </>
                                )}
                            </div>
                        )}
                        <PageLink
                            className="text-link"
                            href="/contact?subject=Tra%C3%A7abilit%C3%A9#demande"
                        >
                            {english ? 'Contact MÉTÉORE' : 'Contacter MÉTÉORE'}
                        </PageLink>
                    </div>
                </div>
            </section>
        </main>
    );
}
