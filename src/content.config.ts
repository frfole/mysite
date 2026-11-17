import {defineCollection} from "astro:content";
import {glob} from "astro/loaders";
import { z } from 'astro/zod';

const blogEntries = defineCollection({
    loader: glob({
        pattern: '**/**/*.md',
        base: './src/collections/blog',
        generateId: options => {
            if ('id' in options.data && typeof options.data.id === 'string') {
                return options.data.id;
            }
            return options.entry.replace('/', '-').replace(/\.[^.]+$/, '');
        }
    }),
    schema: z.object({
        id: z.string(),
        title: z.string(),
        description: z.string().optional(),
        createdAt: z.coerce.date(),
        lastUpdatedAt: z.coerce.date().optional()
    })
});

const ideas = defineCollection({
    loader: glob({
        pattern: '**/**/*.md',
        base: './src/collections/ideas',
        generateId: options => {
            if ('id' in options.data && typeof options.data.id === 'string') {
                return options.data.id;
            }
            return options.entry.replace('/', '-').replace(/\.[^.]+$/, '');
        }
    }),
    schema: z.object({
        id: z.string(),
        title: z.string(),
        description: z.string().optional(),
        createdAt: z.coerce.date(),
        lastUpdatedAt: z.coerce.date().optional()
    })
});

const notes = defineCollection({
    loader: glob({
        pattern: '**/**/*.md',
        base: './src/collections/notes',
        generateId: options => {
            if ('id' in options.data && typeof options.data.id === 'string') {
                return options.data.id;
            }
            return options.entry.replace('/', '-').replace(/\.[^.]+$/, '');
        }
    }),
    schema: z.object({
        id: z.string(),
        title: z.string(),
        description: z.string().optional(),
        createdAt: z.coerce.date(),
        lastUpdatedAt: z.coerce.date().optional()
    })
});

// noinspection JSUnusedGlobalSymbols
export const collections = {
    blogEntries,
    ideas,
    notes
}
