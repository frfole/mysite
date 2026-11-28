import {z} from "astro/zod";
import {reference} from "astro:content";
import {Language} from "@/dto/core/language.ts";

export const Author = z.object({
    name: z.string()
});

export const Series = z.object({
    name: z.string()
});

export enum BookLogEntryType {
    START_READING = 'startReading',
    FINISH_READING = 'finishReading',
    STOP_READING = 'stopReading'
}

export const BookLogEntryStartReading = z.object({
    type: z.literal(BookLogEntryType.START_READING),
    at: z.coerce.date().optional(),
    language: z.enum(Language)
});
export const BookLogEntryFinishReading = z.object({
    type: z.literal(BookLogEntryType.FINISH_READING),
    at: z.coerce.date(),
    readingTime: z.number().optional(),
    rating: z.number().min(0).max(1).optional()
});
export const BookLogEntryStopReading = z.object({
    type: z.literal(BookLogEntryType.STOP_READING),
    at: z.coerce.date(),
    readingTime: z.number()
});

export const BookLog = z.discriminatedUnion("type", [
    BookLogEntryStartReading,
    BookLogEntryFinishReading,
    BookLogEntryStopReading
]);

export const Book = z.object({
    title: z.string(),
    author: z.array(reference("readingAuthors")),
    createdAt: z.coerce.date(),
    series: z.array(reference("readingSeries")).default([]),
    log: z.array(BookLog).default([]),
    haveCopy: z.boolean().optional()
});

export enum BookStatus {
    /** The user have not began reading the book yet */
    NOT_READ = 'notRead',
    /** The user is reading the book */
    READING = 'reading',
    /** The user have read the book */
    READ = 'read',
    /** The user began reading the book, but did not finish it */
    STOPPED_READING = 'stoppedReading'
}

export function getBookStatus(book: z.infer<typeof Book>): BookStatus {
    let status = BookStatus.NOT_READ;
    for (const logEntry of book.log) {
        if (logEntry.type === BookLogEntryType.START_READING) {
            status = BookStatus.READING;
        } else if (logEntry.type === BookLogEntryType.FINISH_READING) {
            status = BookStatus.READ;
        } else if (logEntry.type === BookLogEntryType.STOP_READING) {
            status = BookStatus.STOPPED_READING;
        }
    }
    return status;
}
