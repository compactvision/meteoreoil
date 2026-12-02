import { Link, usePage } from '@inertiajs/react';
import type { ComponentProps } from 'react';
import { localizedHref } from './navigation';

type PageLinkProps = Pick<
    ComponentProps<'a'>,
    'aria-current' | 'children' | 'className' | 'aria-label'
> & {
    href: string;
    onClick?: () => void;
    prefetch?: boolean;
    localized?: boolean;
    'data-reveal'?: string;
};

export function PageLink({
    href,
    prefetch,
    localized = true,
    ...props
}: PageLinkProps) {
    const {
        url,
        props: { english },
    } = usePage<{ english?: boolean }>();
    const target = localized ? localizedHref(href, english === true) : href;
    const [path, fragment] = target.split('#');
    const currentPath = url.replace(/^https?:\/\/[^/]+/, '').split('#')[0];

    if (fragment && path === currentPath) {
        return <a {...props} href={`#${fragment}`} />;
    }

    return <Link {...props} href={target} prefetch={prefetch} />;
}
