import {defineCollection} from "astro:content";
import {file, glob} from "astro/loaders";
import { z } from 'astro/zod';
import {Author, Book, Series} from "@/dto/collections/reading.ts";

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

const readingBooks = defineCollection({
    loader: file('./src/collections/reading/books.json'),
    schema: Book
});

const readingAuthors = defineCollection({
    loader: file('./src/collections/reading/authors.json'),
    schema: Author
});

const readingSeries = defineCollection({
    loader: file('./src/collections/reading/series.json'),
    schema: Series
});

// noinspection JSUnusedGlobalSymbols
export const collections = {
    blogEntries,
    ideas,
    notes,
    readingBooks,
    readingAuthors,
    readingSeries
}
