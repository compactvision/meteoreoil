import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useEffect, useRef } from 'react';
import '../../css/hero-motion.css';
import { PageLink } from './page-link';

export function Hero({ english }: { english: boolean }) {
    const hero = useRef<HTMLElement>(null);
    const title = english
        ? ['Performance for', 'every engine.']
        : ['La performance', 'au service de', 'vos moteurs.'];

    useEffect(() => {
        const scene = hero.current;
        if (!scene) return;

        const canTilt = matchMedia(
            '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
        );
        let frame = 0;

        function tilt(event: PointerEvent) {
            if (!scene || !canTilt.matches || event.pointerType !== 'mouse')
                return;

            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                const { left, top, width, height } =
                    scene.getBoundingClientRect();
                const x = ((event.clientX - left) / width - 0.5) * 2;
                const y = ((event.clientY - top) / height - 0.5) * 2;
                scene.style.setProperty('--hero-pointer-x', x.toFixed(3));
                scene.style.setProperty('--hero-pointer-y', y.toFixed(3));
            });
        }

        function reset() {
            cancelAnimationFrame(frame);
            scene?.style.removeProperty('--hero-pointer-x');
            scene?.style.removeProperty('--hero-pointer-y');
        }

        scene.addEventListener('pointermove', tilt, { passive: true });
        scene.addEventListener('pointerleave', reset);
        canTilt.addEventListener('change', reset);

        return () => {
            scene.removeEventListener('pointermove', tilt);
            scene.removeEventListener('pointerleave', reset);
            canTilt.removeEventListener('change', reset);
            reset();
        };
    }, []);

    return (
        <section
            ref={hero}
            className="brand-hero commercial-hero motion-hero"
            aria-labelledby="hero-title"
        >
            <div className="hero-visual" aria-hidden="true">
                <div className="hero-background-drift">
                    <div className="hero-background-depth">
                        <img
                            className="hero-image"
                            src="/meteore/turbo-hero.webp"
                            alt=""
                            width="1536"
                            height="1024"
                            fetchPriority="high"
                        />
                    </div>
                </div>
            </div>
            <div className="site-width hero-layout">
                <div className="hero-copy">
                    <p className="hero-kicker">
                        {english
                            ? 'MÉTÉORE, the brand of champions'
                            : 'MÉTÉORE, la marque des champions'}
                    </p>
                    <h1 id="hero-title" aria-label={title.join(' ')}>
                        {title.map((line) => (
                            <span className="hero-headline-mask" key={line}>
                                <span className="hero-headline-line">
                                    {line}{' '}
                                </span>
                            </span>
                        ))}
                    </h1>
                    <p className="hero-description">
                        {english
                            ? 'Lubricants and fluids for drivers, fleets and industrial equipment around the world.'
                            : 'Des lubrifiants et fluides pour les automobilistes, les flottes et les équipements industriels du monde entier.'}
                    </p>
                    <div className="hero-links">
                        <PageLink
                            className="button hero-primary"
                            href="/produits"
                        >
                            {english
                                ? 'Explore products'
                                : 'Découvrir nos produits'}{' '}
                            <ArrowRight size={18} aria-hidden />
                        </PageLink>
                        <PageLink
                            className="button hero-secondary"
                            href="/services"
                        >
                            {english
                                ? 'Explore services'
                                : 'Découvrir nos services'}
                        </PageLink>
                    </div>
                </div>
                <div className="hero-stage">
                    <div className="hero-stage-drift">
                        <div className="hero-stage-depth">
                            <div className="hero-dial" aria-hidden="true" />
                            <div className="hero-packshot-entrance">
                                <figure className="hero-product hero-packshot">
                                    <div className="hero-packshot-image">
                                        <img
                                            src="/meteore/produits/sae40-5l-recto.webp"
                                            alt={
                                                english
                                                    ? 'MÉTÉORE SAE 40 oil can'
                                                    : 'Bidon d’huile MÉTÉORE SAE 40'
                                            }
                                            width="678"
                                            height="960"
                                        />
                                    </div>
                                    <figcaption>
                                        <PageLink
                                            className="hero-product-link"
                                            href="/produits/sae-40"
                                        >
                                            MÉTÉORE SAE 40
                                            <span>
                                                5 L{' '}
                                                <ArrowUpRight
                                                    size={16}
                                                    aria-hidden
                                                />
                                            </span>
                                        </PageLink>
                                    </figcaption>
                                </figure>
                            </div>
                        </div>
                    </div>
                </div>
                <a className="hero-scroll-link" href="#solutions">
                    <span className="hero-scroll-icon">
                        <ArrowDown size={16} aria-hidden />
                    </span>
                    {english ? 'Browse the ranges' : 'Voir les gammes'}
                </a>
            </div>
        </section>
    );
}
