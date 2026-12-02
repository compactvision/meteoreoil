import { useEffect, type RefObject } from 'react';

const revealSelector = '[data-reveal]';
const revealLead = 72;

export function useScrollReveal(
    site: RefObject<HTMLDivElement | null>,
    page: string,
) {
    useEffect(() => {
        if (!site.current || !('IntersectionObserver' in window)) return;
        const root = site.current;
        const motion = matchMedia('(prefers-reduced-motion: reduce)');

        const seen = new WeakSet<Element>();
        const pending = new Set<Element>();
        const observer = new IntersectionObserver(
            (entries) => {
                for (const {
                    target,
                    isIntersecting,
                    boundingClientRect,
                } of entries) {
                    if (!isIntersecting || !pending.has(target)) continue;

                    const lead = window.innerHeight - boundingClientRect.top;
                    const inView = Math.min(lead, boundingClientRect.height);
                    const jumpedIntoView =
                        inView > Math.min(110, boundingClientRect.height / 2);
                    reveal(target, !jumpedIntoView);
                }
            },
            { rootMargin: `0px 0px ${revealLead}px 0px` },
        );

        function reveal(element: Element, animate: boolean) {
            pending.delete(element);
            seen.add(element);
            observer.unobserve(element);
            if (animate) {
                element.setAttribute('data-reveal-state', 'visible');
            } else {
                element.removeAttribute('data-reveal-state');
            }
        }

        function revealAncestors(element: Element | null) {
            for (
                let current = element?.closest(revealSelector);
                current && root.contains(current);
                current = current.parentElement?.closest(revealSelector)
            ) {
                reveal(current, false);
            }
        }

        function handleFocus(event: FocusEvent) {
            if (event.target instanceof Element) revealAncestors(event.target);
        }

        function revealAnchor() {
            revealAncestors(document.querySelector(':target'));
        }

        function observe(elements: Iterable<Element>) {
            // Leave anything already reached visible, including deep links.
            const candidates = Array.from(elements).filter(
                (element) => !seen.has(element) && !pending.has(element),
            );
            const offscreen = candidates.filter((element) => {
                if (
                    element.getBoundingClientRect().top >=
                    window.innerHeight - 16
                )
                    return true;
                seen.add(element);
                return false;
            });
            for (const element of offscreen) {
                pending.add(element);
                element.setAttribute('data-reveal-state', 'pending');
                observer.observe(element);
            }
        }

        const changes = new MutationObserver((records) => {
            const added = new Set<Element>();
            for (const { addedNodes } of records) {
                for (const node of addedNodes) {
                    if (!(node instanceof Element) || !root.contains(node))
                        continue;
                    if (node.matches(revealSelector)) added.add(node);
                    node.querySelectorAll(revealSelector).forEach((element) =>
                        added.add(element),
                    );
                }
            }
            for (const element of pending) {
                if (root.contains(element)) continue;
                observer.unobserve(element);
                element.removeAttribute('data-reveal-state');
                pending.delete(element);
            }
            observe(added);
        });

        function stopObserving() {
            observer.disconnect();
            changes.disconnect();
            pending.clear();
            root.querySelectorAll('[data-reveal-state]').forEach((element) =>
                element.removeAttribute('data-reveal-state'),
            );
        }

        function syncMotion() {
            stopObserving();
            if (motion.matches) return;

            revealAnchor();
            observe(root.querySelectorAll(revealSelector));
            changes.observe(root, { childList: true, subtree: true });
        }

        syncMotion();
        root.addEventListener('focusin', handleFocus);
        window.addEventListener('hashchange', revealAnchor);
        motion.addEventListener('change', syncMotion);
        return () => {
            root.removeEventListener('focusin', handleFocus);
            window.removeEventListener('hashchange', revealAnchor);
            motion.removeEventListener('change', syncMotion);
            stopObserving();
        };
    }, [site, page]);
}
