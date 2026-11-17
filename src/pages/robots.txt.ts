import type {APIRoute} from 'astro';

export const GET = (async (context) =>  {
    const sitemapURL = new URL('sitemap-index.xml', context.site!);
    return new Response(`\
User-agent: *
Allow: /

Sitemap: ${sitemapURL.href}
`
    );
}) satisfies APIRoute
