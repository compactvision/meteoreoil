<!DOCTYPE html>
<html lang="{{ ($page['props']['english'] ?? false) ? 'en' : 'fr' }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="csrf-token" content="{{ csrf_token() }}">
        @if (($page['props']['page'] ?? null) === 'home')
            <link rel="preload" as="image" href="/meteore/turbo-hero.webp" fetchpriority="high">
        @endif
        <link rel="icon" href="/meteore/logo.png" type="image/png">
        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])
        <x-inertia::head>
            @if (isset($seo))
                <meta data-inertia="description" name="description" content="{{ $seo['description'] }}">
                <meta data-inertia="robots" name="robots" content="{{ $seo['indexable'] ? 'index,follow' : 'noindex,follow' }}">
                <link data-inertia="canonical" rel="canonical" href="{{ $seo['canonical'] }}">
                <link data-inertia="alternate-fr" rel="alternate" hreflang="fr" href="{{ $seo['fr'] }}">
                <link data-inertia="alternate-en" rel="alternate" hreflang="en" href="{{ $seo['en'] }}">
                <link data-inertia="alternate-default" rel="alternate" hreflang="x-default" href="{{ $seo['fr'] }}">
                <meta data-inertia="og-site" property="og:site_name" content="MÉTÉORE">
                <meta data-inertia="og-title" property="og:title" content="{{ $seo['title'] }}">
                <meta data-inertia="og-description" property="og:description" content="{{ $seo['description'] }}">
                <meta data-inertia="og-url" property="og:url" content="{{ $seo['canonical'] }}">
            @endif
            <title>{{ $seo['title'] ?? 'MÉTÉORE Lubrifiants' }}</title>
        </x-inertia::head>
    </head>
    <body class="antialiased">
        <x-inertia::app />
    </body>
</html>
