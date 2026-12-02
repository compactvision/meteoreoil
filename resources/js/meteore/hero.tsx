import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useEffect, useRef } from 'react';
import '../../css/hero-motion.css';
import { PageLink } from './page-link';

const clamp = (value: number, min: number, max: number) =>
    Math.max(min, Math.min(value, max));

export function Hero({ english }: { english: boolean }) {
    const hero = useRef<HTMLElement>(null);
    const title = english
        ? ['Performance for', 'every engine.']
        : ['La performance', 'au service de', 'vos moteurs.'];

    useEffect(() => {
        const scene = hero.current;
        if (!scene) return;

        const motion = matchMedia('(prefers-reduced-motion: no-preference)');
        const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
        let pointer: { x: number; y: number } | undefined;
        let frame = 0;

        function draw() {
            frame = 0;
            if (!scene || !motion.matches) return;

            const { left, top, width, height } = scene.getBoundingClientRect();
            const progress = clamp(-top / height, 0, 1);
            const x = pointer
                ? clamp(((pointer.x - left) / width - 0.5) * 2, -1, 1)
                : 0;
            const y = pointer
                ? clamp(((pointer.y - top) / height - 0.5) * 2, -1, 1)
                : 0;

            scene.style.setProperty('--hero-scroll', progress.toFixed(3));
            scene.style.setProperty('--hero-pointer-x', x.toFixed(3));
            scene.style.setProperty('--hero-pointer-y', y.toFixed(3));
        }

        function scheduleDraw() {
            if (motion.matches && !frame) frame = requestAnimationFrame(draw);
        }

        function move(event: PointerEvent) {
            if (
                !motion.matches ||
                !finePointer.matches ||
                event.pointerType !== 'mouse'
            )
                return;
            pointer = { x: event.clientX, y: event.clientY };
            scheduleDraw();
        }

        function resetPointer() {
            pointer = undefined;
            scheduleDraw();
        }

        function syncMotion() {
            if (!scene) return;
            pointer = undefined;
            if (motion.matches) {
                scheduleDraw();
                return;
            }

            cancelAnimationFrame(frame);
            frame = 0;
            scene.style.removeProperty('--hero-scroll');
            scene.style.removeProperty('--hero-pointer-x');
            scene.style.removeProperty('--hero-pointer-y');
        }

        scene.addEventListener('pointermove', move, { passive: true });
        scene.addEventListener('pointerleave', resetPointer);
        window.addEventListener('scroll', scheduleDraw, { passive: true });
        window.addEventListener('resize', scheduleDraw);
        motion.addEventListener('change', syncMotion);
        finePointer.addEventListener('change', resetPointer);
        syncMotion();

        return () => {
            cancelAnimationFrame(frame);
            scene.removeEventListener('pointermove', move);
            scene.removeEventListener('pointerleave', resetPointer);
            window.removeEventListener('scroll', scheduleDraw);
            window.removeEventListener('resize', scheduleDraw);
            motion.removeEventListener('change', syncMotion);
            finePointer.removeEventListener('change', resetPointer);
        };
    }, []);

    return (
        <section
            ref={hero}
            className="brand-hero commercial-hero motion-hero"
            aria-labelledby="hero-title"
        >
            <div className="hero-visual" aria-hidden="true">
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
                    <div className="hero-stage-camera">
                        <div className="hero-orbit" aria-hidden="true">
                            <span className="hero-orbit-line hero-orbit-line-outer" />
                            <span className="hero-orbit-line hero-orbit-line-inner" />
                        </div>
                        <div className="hero-pedestal" aria-hidden="true" />
                        <figure className="hero-product">
                            <div className="hero-product-projection">
                                <div className="hero-product-body">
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
                            </div>
                            <figcaption>
                                <PageLink
                                    className="hero-product-link"
                                    href="/produits/sae-40"
                                >
                                    MÉTÉORE SAE 40
                                    <span className="hero-product-size">
                                        5 L
                                    </span>
                                    <ArrowUpRight size={14} aria-hidden />
                                </PageLink>
                            </figcaption>
                        </figure>
                    </div>
                </div>
                <a className="hero-scroll-link" href="#solutions">
                    <span className="hero-scroll-icon">
                        <ArrowDown size={15} aria-hidden />
                    </span>
                    {english
                        ? 'Explore the applications'
                        : 'Voir les applications'}
                </a>
            </div>
        </section>
    );
}
