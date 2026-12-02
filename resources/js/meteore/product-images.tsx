import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { useId, useRef, useState, type PointerEvent } from 'react';
import type { Product } from './catalog';

const photoUrl = (filename: string) => `/meteore/produits/${filename}.webp`;

function photoCaption(caption: string, english: boolean) {
    if (!english) return caption;
    return caption
        .replace(
            'Bidon de 5 L · visuel d’illustration',
            '5 L container · illustration',
        )
        .replace('recto', 'front')
        .replace('verso', 'back')
        .replace('autre étiquette', 'alternative label');
}

export function ProductImages({
    product,
    english = false,
    featured = false,
}: {
    product: Product;
    english?: boolean;
    featured?: boolean;
}) {
    const [selected, setSelected] = useState(0);
    const preview = useRef<HTMLDialogElement>(null);
    const opener = useRef<HTMLButtonElement>(null);
    const closeButton = useRef<HTMLButtonElement>(null);
    const swipeStart = useRef<{ id: number; x: number; y: number } | null>(
        null,
    );
    const titleId = useId();

    const photos = product.photos;
    const count = photos.length;
    const [filename, photoLabel] = photos[selected];
    const caption = photoCaption(photoLabel, english);
    const src = photoUrl(filename);
    const alt = `${product.name}, ${caption}`;
    const copy = english
        ? {
              enlarge: 'Enlarge photo of',
              gallery: 'Photos of',
              show: 'Show',
              close: 'Close photo',
              previous: 'Previous photo',
              next: 'Next photo',
              swipe: 'Swipe to change view',
          }
        : {
              enlarge: 'Agrandir la photo de',
              gallery: 'Photos de',
              show: 'Afficher',
              close: 'Fermer la photo',
              previous: 'Photo précédente',
              next: 'Photo suivante',
              swipe: 'Balayer pour changer de vue',
          };

    function changeView(step: number) {
        setSelected((previous) => (previous + count + step) % count);
    }

    function startSwipe(event: PointerEvent<HTMLDivElement>) {
        swipeStart.current = null;
        if (count < 2 || !event.isPrimary || event.button !== 0) return;

        swipeStart.current = {
            id: event.pointerId,
            x: event.clientX,
            y: event.clientY,
        };
        event.currentTarget.setPointerCapture(event.pointerId);
    }

    function finishSwipe(event: PointerEvent<HTMLDivElement>) {
        const start = swipeStart.current;
        swipeStart.current = null;
        if (!start || start.id !== event.pointerId) return;

        const dx = event.clientX - start.x;
        const dy = event.clientY - start.y;
        if (Math.abs(dx) >= 44 && Math.abs(dx) > Math.abs(dy) * 1.35) {
            changeView(dx < 0 ? 1 : -1);
        }
    }

    return (
        <div className="product-gallery">
            <button
                ref={opener}
                type="button"
                className="product-photo product-photo-opener"
                aria-label={`${copy.enlarge} ${product.name}`}
                aria-haspopup="dialog"
                onClick={() => {
                    preview.current?.showModal();
                    closeButton.current?.focus();
                }}
            >
                <img
                    key={src}
                    src={src}
                    alt={alt}
                    loading={featured ? 'eager' : 'lazy'}
                    fetchPriority={featured && selected === 0 ? 'high' : 'auto'}
                />
                <span className="product-photo-expand" aria-hidden>
                    <Maximize2 size={17} strokeWidth={1.7} />
                </span>
            </button>
            <p className="product-gallery-caption" aria-live="polite">
                {caption}
            </p>
            {count > 1 && (
                <div
                    className="product-thumbnails"
                    role="group"
                    aria-label={`${copy.gallery} ${product.name}`}
                >
                    {photos.map(([file, label], index) => (
                        <button
                            type="button"
                            key={file}
                            onClick={() => setSelected(index)}
                            aria-label={`${copy.show} ${photoCaption(label, english)}`}
                            aria-pressed={selected === index}
                            title={photoCaption(label, english)}
                        >
                            <img src={photoUrl(file)} alt="" loading="lazy" />
                        </button>
                    ))}
                </div>
            )}
            <dialog
                ref={preview}
                className="product-lightbox"
                aria-labelledby={titleId}
                onClose={() => opener.current?.focus({ preventScroll: true })}
                onKeyDown={(event) => {
                    if (
                        count < 2 ||
                        !['ArrowLeft', 'ArrowRight'].includes(event.key)
                    )
                        return;
                    event.preventDefault();
                    changeView(event.key === 'ArrowLeft' ? -1 : 1);
                }}
            >
                <div className="product-lightbox-header">
                    <h2 id={titleId}>{product.name}</h2>
                    <button
                        ref={closeButton}
                        type="button"
                        className="product-lightbox-button"
                        aria-label={copy.close}
                        onClick={() => preview.current?.close()}
                    >
                        <X size={22} aria-hidden />
                    </button>
                </div>
                <div
                    className="product-lightbox-stage"
                    onPointerDown={startSwipe}
                    onPointerUp={finishSwipe}
                    onPointerCancel={() => {
                        swipeStart.current = null;
                    }}
                >
                    <img
                        key={src}
                        src={src}
                        alt={alt}
                        loading="lazy"
                        draggable={false}
                    />
                </div>
                {count > 1 && (
                    <div className="product-lightbox-navigation">
                        <button
                            className="product-lightbox-button"
                            type="button"
                            aria-label={copy.previous}
                            onClick={() => changeView(-1)}
                        >
                            <ChevronLeft size={23} aria-hidden />
                        </button>
                        <p
                            className="product-lightbox-caption"
                            aria-live="polite"
                            aria-atomic="true"
                        >
                            {caption}{' '}
                            <span>
                                · {selected + 1} / {count}
                            </span>
                        </p>
                        <button
                            className="product-lightbox-button"
                            type="button"
                            aria-label={copy.next}
                            onClick={() => changeView(1)}
                        >
                            <ChevronRight size={23} aria-hidden />
                        </button>
                        <p className="product-lightbox-hint">{copy.swipe}</p>
                    </div>
                )}
            </dialog>
        </div>
    );
}
