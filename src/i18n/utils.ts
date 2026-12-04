import {defaultLang, ui} from "@/i18n/ui";
import {Language} from "@/dto/core/language.ts";

export function splitLocalizedUrl(url: URL) {
    let [, lang] = url.pathname.split('/');
    let path = url.pathname;
    if (lang != null && Object.values(Language).includes(lang as Language)) {
        // The url has language
        // Remove `/{language}` from the start
        path = url.pathname.replace(new RegExp(`^/${lang}(?=/|$)`), '');
        if (path.length === 0) {
            path = '/';
        }
    } else {
        lang = defaultLang;
    }
    return {
        lang: (lang ?? defaultLang) as Language,
        path: path
    };
}

export function getLangFromUrl(url: URL) {
    const [, lang] = url.pathname.split('/');
    if (lang != null && Object.values(Language).includes(lang as Language)) return lang as Language;
    return defaultLang;
}

export function useTranslations<L extends Language>(lang: L) {
    const localizedUI: typeof ui[L] = ui[lang];
    return function t<K extends keyof typeof ui[L]>(key: K): typeof ui[L][K] {
        return localizedUI[key];
    };
}

export function tLanguage<T>(t: (key: keyof (typeof ui)[typeof defaultLang]) => T, lang: Language): T {
    if (lang === Language.CS) {
        return t('language.cs');
    } else if (lang === Language.EN) {
        return t('language.en');
    } else {
        return t('language.en');
    }
}
