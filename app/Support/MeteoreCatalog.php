<?php

namespace App\Support;

class MeteoreCatalog
{
    /**
     * @return list<array{id: int, slug: string, name: string, grade: string, category: int, code?: string, description: string, descriptionEn: string, sizes: list<int>}>
     */
    public static function products(): array
    {
        return json_decode((string) file_get_contents(resource_path('data/meteore-products.json')), true, flags: JSON_THROW_ON_ERROR);
    }

    /** @return array{id: int, slug: string, name: string, grade: string, category: int, code?: string, description: string, descriptionEn: string, sizes: list<int>}|null */
    public static function product(string $slug): ?array
    {
        return collect(self::products())->firstWhere('slug', $slug);
    }
}
