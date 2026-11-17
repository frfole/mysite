import rss from '@astrojs/rss';
import {getCollection} from "astro:content";
import type {APIContext} from "astro";

export async function GET(context: APIContext) {
    const ideas = await getCollection('ideas');

    return rss({
        title: 'Ideas',
        description: 'Random ideas for interesting projects, that I do not have time for or I did not got to them.',
        site: context.site!,
        items: ideas.map(idea => {
            return {
                title: idea.data.title,
                description: idea.data.description,
                author: 'Štěpán Fröde',
                pubDate: idea.data.createdAt,
                link: `/idea/${idea.id}/`
            }
        }),
    });
}
