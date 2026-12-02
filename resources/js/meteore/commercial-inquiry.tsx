import { Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { getCountries, getCountryName } from './markets';
import { PrivacyNotice } from './privacy';
import '../../css/commercial.css';

type InquiryKind = 'contact' | 'service' | 'partnership';

type InquiryProps = {
    english: boolean;
    kind?: InquiryKind;
    subject?: string;
    message?: string;
    country?: string;
};

type InquiryField = {
    name: string;
    label: string;
    type?: 'email' | 'tel' | 'textarea';
    autoComplete?: string;
    defaultValue?: string;
    limit: number;
    required?: boolean;
};

export function CommercialInquiryForm({
    english,
    kind = 'contact',
    subject,
    message,
    country,
}: InquiryProps) {
    const [sending, setSending] = useState(false);
    const [invalid, setInvalid] = useState<string[]>([]);
    const [status, setStatus] = useState<{
        error: boolean;
        text: string;
    }>();
    const partnership = kind === 'partnership';
    const countryCode = country?.toUpperCase() ?? '';
    const fields: InquiryField[] = [
        {
            name: 'name',
            label: english ? 'Full name' : 'Nom complet',
            autoComplete: 'name',
            limit: 150,
            required: true,
        },
        {
            name: 'email',
            label: english ? 'Email' : 'E-mail',
            type: 'email',
            autoComplete: 'email',
            limit: 254,
            required: true,
        },
        {
            name: 'phone',
            label: english
                ? 'Phone, including country code'
                : 'Téléphone avec indicatif',
            type: 'tel',
            autoComplete: 'tel',
            limit: 50,
            required: partnership || kind === 'service',
        },
        {
            name: 'company',
            label: english ? 'Company name' : 'Raison sociale',
            autoComplete: 'organization',
            limit: 150,
            required: partnership,
        },
    ];
    const businessFields: InquiryField[] = partnership
        ? [
              {
                  name: 'city',
                  label: english ? 'City' : 'Ville',
                  autoComplete: 'address-level2',
                  limit: 100,
                  required: true,
              },
              {
                  name: 'sector',
                  label: english ? 'Industry' : 'Secteur d’activité',
                  limit: 150,
                  required: true,
              },
              {
                  name: 'network',
                  label: english
                      ? 'Existing sales network'
                      : 'Réseau commercial existant',
                  type: 'textarea',
                  limit: 2000,
                  required: true,
              },
              {
                  name: 'capacity',
                  label: english
                      ? 'Distribution capacity'
                      : 'Capacité de distribution',
                  type: 'textarea',
                  limit: 2000,
                  required: true,
              },
          ]
        : [
              {
                  name: 'subject',
                  label: english ? 'Subject' : 'Objet',
                  defaultValue: subject?.slice(0, 200),
                  limit: 200,
              },
          ];
    const messageField: InquiryField = {
        name: 'message',
        label: 'Message',
        type: 'textarea',
        defaultValue: message?.slice(0, 5000),
        limit: 5000,
        required: !partnership,
    };

    async function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (sending) return;

        const form = event.currentTarget;
        const payload = Object.fromEntries(new FormData(form));
        setSending(true);
        setInvalid([]);
        setStatus(undefined);
        try {
            const response = await fetch('/demandes-commerciales', {
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN':
                        document.querySelector<HTMLMetaElement>(
                            'meta[name="csrf-token"]',
                        )?.content ?? '',
                },
                body: JSON.stringify({ ...payload, kind }),
            });

            if (response.status === 422) {
                const result: { errors?: Record<string, string[]> } =
                    await response.json();
                setInvalid(Object.keys(result.errors ?? {}));
                setStatus({
                    error: true,
                    text: english
                        ? 'Check the highlighted fields and resubmit your request.'
                        : 'Vérifiez les champs signalés puis renvoyez votre demande.',
                });
                return;
            }
            if (response.status === 429) {
                setStatus({
                    error: true,
                    text: english
                        ? 'Too many requests. Wait a moment before trying again.'
                        : 'Trop de demandes ont été envoyées. Patientez un instant avant de réessayer.',
                });
                return;
            }
            if (!response.ok) throw new Error();

            form.reset();
            setStatus({
                error: false,
                text: english
                    ? 'Your request has been received.'
                    : 'Votre demande a été enregistrée.',
            });
        } catch {
            setStatus({
                error: true,
                text: english
                    ? 'Your request could not be sent. Please try again.'
                    : 'Votre demande n’a pas pu être envoyée. Réessayez.',
            });
        } finally {
            setSending(false);
        }
    }

    function field({
        autoComplete,
        defaultValue,
        label,
        limit,
        name,
        required,
        type,
    }: InquiryField) {
        const attributes = {
            name,
            maxLength: limit,
            defaultValue,
            required,
            'aria-invalid': invalid.includes(name) || undefined,
        };
        return (
            <label
                key={
                    name === 'subject' || name === 'message'
                        ? `${name}:${defaultValue}`
                        : name
                }
                className={
                    type === 'textarea' ? 'commercial-form-full' : undefined
                }
            >
                <span>
                    {label}
                    {required && ' *'}
                </span>
                {type === 'textarea' ? (
                    <textarea {...attributes} rows={4} />
                ) : (
                    <input
                        {...attributes}
                        type={type ?? 'text'}
                        autoComplete={autoComplete}
                    />
                )}
            </label>
        );
    }

    return (
        <form className="commercial-form" onSubmit={submit}>
            <p className="commercial-form-hint">
                {english
                    ? 'Fields marked with an asterisk are required.'
                    : 'Les champs suivis d’un astérisque sont obligatoires.'}
            </p>
            <fieldset disabled={sending}>
                {fields.map(field)}
                <label>
                    <span>
                        {english
                            ? 'Country or territory'
                            : 'Pays ou territoire'}
                        {partnership && ' *'}
                    </span>
                    <select
                        key={countryCode}
                        name="country"
                        autoComplete="country"
                        defaultValue={
                            getCountryName(countryCode, english)
                                ? countryCode
                                : ''
                        }
                        required={partnership}
                        aria-invalid={invalid.includes('country') || undefined}
                    >
                        <option value="">
                            {english
                                ? 'Select a market'
                                : 'Sélectionner un marché'}
                        </option>
                        {getCountries(english).map(({ code, name }) => (
                            <option key={code} value={code}>
                                {name}
                            </option>
                        ))}
                    </select>
                </label>
                {businessFields.map(field)}
                {field(messageField)}
            </fieldset>
            <PrivacyNotice english={english} />
            {status && (
                <p
                    className="commercial-form-status"
                    role={status.error ? 'alert' : 'status'}
                >
                    {status.text}
                </p>
            )}
            <div className="commercial-form-actions">
                <button
                    className="button primary"
                    type="submit"
                    disabled={sending}
                >
                    <Send size={16} aria-hidden />
                    {sending
                        ? english
                            ? 'Sending…'
                            : 'Envoi…'
                        : english
                          ? 'Send my request'
                          : 'Envoyer ma demande'}
                </button>
                <p>
                    {english
                        ? 'We use your contact details to process this request.'
                        : 'Vos coordonnées servent à traiter cette demande.'}
                </p>
            </div>
        </form>
    );
}
