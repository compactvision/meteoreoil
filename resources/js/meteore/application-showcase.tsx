import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import '../../css/application-showcase.css';
import { PageLink } from './page-link';

const scenes = [
    {
        image: '/meteore/application-auto-moto.webp',
        href: '/secteurs/automobile',
        fr: {
            title: 'Automobile',
            detail: 'Des lubrifiants pour les voitures et les utilitaires du quotidien, choisis selon les exigences du moteur.',
        },
        en: {
            title: 'Automotive',
            detail: 'Lubricants for everyday cars and vans, selected to meet the requirements of the engine.',
        },
    },
    {
        image: '/meteore/application-heavy-duty.webp',
        href: '/secteurs/transport-logistique',
        fr: {
            title: 'Poids lourds',
            detail: 'Des solutions pour le transport et les flottes, où la disponibilité des véhicules compte à chaque trajet.',
        },
        en: {
            title: 'Heavy duty',
            detail: 'Solutions for transport and fleet operators that depend on keeping their vehicles available.',
        },
    },
    {
        image: '/meteore/application-industriel.webp',
        href: '/secteurs/industries',
        fr: {
            title: 'Industrie',
            detail: 'Des fluides pour les systèmes hydrauliques, les transmissions et les équipements de production.',
        },
        en: {
            title: 'Industry',
            detail: 'Fluids for hydraulic systems, transmissions and production equipment.',
        },
    },
] as const;

const motionQuery =
    '(min-width: 1024px) and (min-height: 690px) and (prefers-reduced-motion: no-preference)';

function positionOf(section: HTMLElement, stage: HTMLElement) {
    const start =
        section.getBoundingClientRect().top -
        (Number.parseFloat(getComputedStyle(stage).top) || 0);
    return {
        start,
        distance: Math.max(1, section.offsetHeight - stage.offsetHeight),
    };
}

export function ApplicationShowcase({ english }: { english: boolean }) {
    const section = useRef<HTMLElement>(null);
    const stage = useRef<HTMLDivElement>(null);
    const [enhanced, setEnhanced] = useState(false);
    const [active, setActive] = useState(0);
    const language = english ? 'en' : 'fr';

    useEffect(() => {
        const media = matchMedia(motionQuery);

        function sync() {
            setEnhanced(media.matches);
        }

        sync();
        media.addEventListener('change', sync);
        return () => media.removeEventListener('change', sync);
    }, []);

    useEffect(() => {
        const container = section.current;
        const sticky = stage.current;
        if (!enhanced || !container || !sticky) return;
        let frame = 0;
        let current = -1;
        let previousProgress = -1;

        function update() {
            frame = 0;
            if (!container || !sticky) return;

            const { start, distance } = positionOf(container, sticky);
            const progress = Math.min(1, Math.max(0, -start / distance));
            if (Math.abs(progress - previousProgress) < 0.0005) return;
            previousProgress = progress;

            const index = Math.min(
                scenes.length - 1,
                Math.floor(progress * scenes.length),
            );
            sticky.style.setProperty(
                '--application-progress',
                progress.toFixed(4),
            );
            if (index !== current) {
                current = index;
                setActive(index);
            }
        }

        function onScroll() {
            if (!frame) frame = requestAnimationFrame(update);
        }

        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            sticky.style.removeProperty('--application-progress');
        };
    }, [enhanced]);

    function goToScene(index: number) {
        if (!section.current || !stage.current) return;
        const { start, distance } = positionOf(section.current, stage.current);
        const stop = index === 0 ? 0 : (index + 0.22) / scenes.length;
        window.scrollTo({
            top: window.scrollY + start + distance * stop,
            behavior: 'smooth',
        });
    }

    const discover = english ? 'Explore this sector' : 'Découvrir le secteur';
    const title = english
        ? 'Lubrication in action'
        : 'La lubrification en action';

    return (
        <section
            className="application-showcase"
            ref={section}
            data-enhanced={enhanced || undefined}
            id="solutions"
            aria-labelledby="application-title"
        >
            <div className="application-stage" ref={stage}>
                <div className="site-width application-inner">
                    <header
                        className="application-heading"
                        data-reveal="heading"
                    >
                        <h2 id="application-title">{title}</h2>
                        <PageLink className="application-all" href="/secteurs">
                            {english ? 'All industries' : 'Tous les secteurs'}
                            <ArrowUpRight size={16} aria-hidden />
                        </PageLink>
                    </header>
                    <div className="application-scenes">
                        {scenes.map((scene, index) => (
                            <article
                                key={scene.href}
                                className="application-scene"
                                data-active={index === active}
                                aria-hidden={
                                    enhanced && index !== active
                                        ? true
                                        : undefined
                                }
                            >
                                <div
                                    className="application-image"
                                    aria-hidden="true"
                                >
                                    <img
                                        src={scene.image}
                                        alt=""
                                        loading="lazy"
                                        width="960"
                                        height="640"
                                    />
                                </div>
                                <div
                                    className="application-shade"
                                    aria-hidden="true"
                                />
                                <div className="application-copy">
                                    <h3>{scene[language].title}</h3>
                                    <p>{scene[language].detail}</p>
                                    <PageLink
                                        className="application-static-link"
                                        href={scene.href}
                                    >
                                        {discover}{' '}
                                        <ArrowUpRight size={16} aria-hidden />
                                    </PageLink>
                                </div>
                            </article>
                        ))}
                    </div>
                    {enhanced && (
                        <div className="application-controls">
                            <div
                                className="application-steps"
                                role="group"
                                aria-label={
                                    english
                                        ? 'Choose an industry'
                                        : 'Choisir un secteur'
                                }
                            >
                                {scenes.map((scene, index) => (
                                    <button
                                        key={scene.href}
                                        type="button"
                                        aria-current={
                                            active === index
                                                ? 'step'
                                                : undefined
                                        }
                                        onClick={() => goToScene(index)}
                                    >
                                        {scene[language].title}
                                    </button>
                                ))}
                            </div>
                            <PageLink
                                className="application-action"
                                href={scenes[active].href}
                            >
                                {discover}
                                <ArrowUpRight size={17} aria-hidden />
                            </PageLink>
                            <div
                                className="application-arrows"
                                role="group"
                                aria-label={
                                    english
                                        ? 'Browse industries'
                                        : 'Parcourir les secteurs'
                                }
                            >
                                <button
                                    type="button"
                                    aria-label={
                                        english
                                            ? 'Previous industry'
                                            : 'Secteur précédent'
                                    }
                                    aria-disabled={active === 0}
                                    onClick={() =>
                                        active > 0 && goToScene(active - 1)
                                    }
                                >
                                    <ArrowLeft size={18} aria-hidden />
                                </button>
                                <button
                                    type="button"
                                    aria-label={
                                        english
                                            ? 'Next industry'
                                            : 'Secteur suivant'
                                    }
                                    aria-disabled={active === scenes.length - 1}
                                    onClick={() =>
                                        active < scenes.length - 1 &&
                                        goToScene(active + 1)
                                    }
                                >
                                    <ArrowRight size={18} aria-hidden />
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
