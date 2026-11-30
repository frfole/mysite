import { defineConfig } from "astro/config";
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
    site: 'https://frodes.cz',
    integrations: [
        sitemap()
    ],
    devToolbar: {
        enabled: false
    },
    i18n: {
        locales: ['en', 'cs'],
        defaultLocale: 'en',
        fallback: {
            cs: 'en'
        },
        routing: {
            fallbackType: "rewrite"
        }
    }
});
