<?php

namespace App\Support;

class MeteoreMarkets
{
    /** @return list<string> */
    public static function countryCodes(): array
    {
        return explode(' ', self::data()['codes']);
    }

    /** @return array<string, mixed> */
    public static function contacts(): array
    {
        return self::data()['contacts'];
    }

    public static function whatsappUrl(string $configuredNumber): ?string
    {
        $number = preg_replace('/\D/', '', $configuredNumber);
        if (! is_string($number) || $number === '') {
            return null;
        }

        foreach (array_column(self::contacts(), 'phone') as $phone) {
            if (is_string($phone) && preg_replace('/\D/', '', $phone) === $number) {
                return 'https://wa.me/'.$number;
            }
        }

        return null;
    }

    /** @return array{codes: string, contacts: array<string, mixed>} */
    private static function data(): array
    {
        return json_decode((string) file_get_contents(resource_path('data/markets.json')), true, flags: JSON_THROW_ON_ERROR);
    }
}
