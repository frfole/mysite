import {defaultLang, ui} from "@/i18n/ui";
import {Language} from "@/dto/core/language.ts";

export function getLangFromUrl(url: URL) {
    const [, lang] = url.pathname.split("/");
    if (lang != null && lang in ui) return lang as keyof typeof ui;
    return defaultLang;
}

export function useTranslations(lang: keyof typeof ui) {
    const localizedUI: Record<string, string> = ui[lang];
    return function t(key: keyof (typeof ui)[typeof defaultLang]) {
        return key in localizedUI ? localizedUI[key] : ui[defaultLang][key];
    };
}

export function tLanguage<T>(t: (key: keyof (typeof ui)[typeof defaultLang]) => T, lang: Language): T {
    if (lang === Language.CS) {
        return t("language.cs");
    } else if (lang === Language.EN) {
        return t("language.en");
    } else {
        return t("language.en");
    }
}
