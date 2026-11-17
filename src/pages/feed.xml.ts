import rss from '@astrojs/rss';
import {getCollection} from "astro:content";
import type {APIContext} from "astro";

export async function GET(context: APIContext) {
    const blogEntries = await getCollection('blogEntries');

    return rss({
        title: 'Štěpán Fröde\'s blog',
        site: context.site!,
        description: 'Štěpán Fröde\'s blog',
        items: blogEntries.map(blogEntry => {
            return {
                title: blogEntry.data.title,
                description: blogEntry.data.description,
                author: 'Štěpán Fröde',
                pubDate: blogEntry.data.createdAt,
                link: `/blog/${blogEntry.id}/`
            }
        }),
    });
}
