import rss from '@astrojs/rss';
import {getCollection} from "astro:content";
import type {APIContext} from "astro";

export async function GET(context: APIContext) {
    const notes = await getCollection('notes');

    return rss({
        title: 'Notes',
        description: 'Random notes that are not worth blog post.',
        site: context.site!,
        items: notes.map(note => {
            return {
                title: note.data.title,
                description: note.data.description,
                author: 'Štěpán Fröde',
                pubDate: note.data.createdAt,
                link: `/notes/${note.id}/`
            }
        }),
    });
}
