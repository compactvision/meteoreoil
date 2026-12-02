import { ArrowRight, BookOpen, Share2 } from 'lucide-react';
import { useState } from 'react';
import articles from '../../data/meteore-advice.json';
import { PageLink } from './page-link';
import { PageHero } from './pages';

export function AdviceSection({
    english,
    preview = false,
}: {
    english: boolean;
    preview?: boolean;
}) {
    const locale = english ? 'en' : 'fr';

    return (
        <section className="section-band commercial-advice" id="conseils">
            <div className="site-width">
                {preview && (
                    <div className="section-heading" data-reveal="heading">
                        <h2>
                            {english
                                ? 'Advice and expertise'
                                : 'Conseils et expertise'}
                        </h2>
                        <PageLink className="text-link" href="/conseils">
                            {english ? 'All guides' : 'Tous les guides'}
                        </PageLink>
                    </div>
                )}
                <div className="commercial-advice-grid" data-reveal-group>
                    {(preview ? articles.slice(0, 3) : articles).map(
                        ({ slug, [locale]: { title, intro } }) => (
                            <PageLink
                                key={slug}
                                className="commercial-advice-card"
                                data-reveal="rise"
                                href={`/conseils/${slug}`}
                            >
                                <BookOpen size={20} aria-hidden />
                                <h3>{title}</h3>
                                <p>{intro}</p>
                                <ArrowRight size={17} aria-hidden />
                            </PageLink>
                        ),
                    )}
                </div>
            </div>
        </section>
    );
}

export function AdvicePage({
    english,
    article,
}: {
    english: boolean;
    article?: string;
}) {
    const [copied, setCopied] = useState(false);
    const record = articles.find(({ slug }) => slug === article);
    if (!record) {
        return (
            <main>
                <PageHero
                    title={
                        english
                            ? 'Advice and expertise'
                            : 'Conseils et expertise'
                    }
                    intro={
                        english
                            ? 'Guides to choosing lubricants and maintaining vehicles and equipment.'
                            : 'Des guides pour choisir vos lubrifiants et entretenir vos véhicules et équipements.'
                    }
                    image="/meteore/engineering.webp"
                />
                <AdviceSection english={english} />
            </main>
        );
    }
    const { title, intro, body } = english ? record.en : record.fr;

    async function share() {
        try {
            if (navigator.share) {
                await navigator.share({ title, url: location.href });
            } else {
                await navigator.clipboard.writeText(location.href);
                setCopied(true);
            }
        } catch {
            // The reader can still copy the address from the browser.
        }
    }

    return (
        <main>
            <PageHero title={title} intro={intro} />
            <section className="section-band">
                <article className="site-width advice-article">
                    {body.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                    ))}
                    <p>
                        <a className="text-link" href={record.source}>
                            {english
                                ? 'Technical reference'
                                : 'Référence technique'}
                        </a>
                    </p>
                    <div className="advice-actions">
                        <PageLink
                            className="button primary"
                            href={
                                article === 'reconnaitre-huile-contrefaite'
                                    ? '/authenticite'
                                    : '/trouver-mon-lubrifiant'
                            }
                        >
                            {article === 'reconnaitre-huile-contrefaite'
                                ? english
                                    ? 'Verify a product'
                                    : 'Vérifier un produit'
                                : english
                                  ? 'Find a lubricant'
                                  : 'Trouver un lubrifiant'}
                        </PageLink>
                        <button
                            type="button"
                            className="button secondary"
                            onClick={() => void share()}
                        >
                            <Share2 size={16} aria-hidden />{' '}
                            {english ? 'Share' : 'Partager'}
                        </button>
                        {copied && (
                            <span role="status">
                                {english ? 'Link copied.' : 'Lien copié.'}
                            </span>
                        )}
                    </div>
                </article>
            </section>
        </main>
    );
}
