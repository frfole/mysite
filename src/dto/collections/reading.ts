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
    GAINED_COPY = 'gainedCopy',
    START_READING = 'startReading',
    PROGRESS = 'progress',
    FINISH_READING = 'finishReading',
    STOP_READING = 'stopReading'
}

export const BookLogEntryGainCopy = z.object({
    type: z.literal(BookLogEntryType.GAINED_COPY).meta({description: 'Type of the entry'}),
    at: z.coerce.date().meta({
        description: 'Date (optionally with time) at which the event occurred',
        examples: ['2026-11-30', '2026-11-30T19:14:14']
    }),
    language: z.enum(Language).meta({
        description: 'Language of the copy',
        example: [Language.EN, Language.CS]
    })
}).meta({description: 'Represents (physical) book gain event'});
export const BookLogEntryStartReading = z.object({
    type: z.literal(BookLogEntryType.START_READING).meta({description: 'Type of the entry'}),
    at: z.coerce.date().optional().meta({
        description: 'Date (optionally with time) at which the event occurred',
        examples: ['2026-11-30', '2026-11-30T19:14:14']
    }),
    language: z.enum(Language).meta({
        description: 'Language it which, the book is being read',
        example: [Language.EN, Language.CS]
    })
}).meta({description: 'Represents book reading start'});
export const BookLogEntryProgress = z.object({
    type: z.literal(BookLogEntryType.PROGRESS).meta({description: 'Type of the entry'}),
    at: z.coerce.date().meta({
        description: 'Date (optionally with time) at which the event occurred',
        examples: ['2026-11-30', '2026-11-30T19:14:14']
    }),
    readingTime: z.number().min(0).optional().meta({
        description: 'Number of minutes spent reading the book so far',
        examples: [10, 436]
    }),
    state: z.number().min(0).max(1).meta({
        description: 'How much of the book was read so far. Should be (number of pages read)/(total number of pages).',
        examples: [0.34, 0.69, 0.9]
    })
}).meta({description: 'Represents update of reading progress'});
export const BookLogEntryFinishReading = z.object({
    type: z.literal(BookLogEntryType.FINISH_READING).meta({description: 'Type of the entry'}),
    at: z.coerce.date().meta({
        description: 'Date (optionally with time) at which the event occurred',
        examples: ['2026-11-30', '2026-11-30T19:14:14']
    }),
    readingTime: z.number().optional().meta({
        description: 'Number of minutes spent reading the book',
        examples: [10, 436]
    }),
    rating: z.number().min(0).max(1).optional().meta({
        description: 'Rating of the book in the range 0-1, 1 being the best and 0 being the worst',
        example: [0, 0.1, 0.7, 1]
    })
}).meta({description: 'Represents finishing book'});
export const BookLogEntryStopReading = z.object({
    type: z.literal(BookLogEntryType.STOP_READING).meta({description: 'Type of the entry'}),
    at: z.coerce.date().meta({
        description: 'Date (optionally with time) at which the event occurred',
        examples: ['2026-11-30', '2026-11-30T19:14:14']
    }),
    readingTime: z.number().meta({
        description: 'Number of minutes spent reading the book',
        examples: [10, 436]
    })
}).meta({description: 'Represents giving up on reading a book'});

export const BookLog = z.discriminatedUnion('type', [
    BookLogEntryGainCopy,
    BookLogEntryStartReading,
    BookLogEntryProgress,
    BookLogEntryFinishReading,
    BookLogEntryStopReading
]).meta({description: 'Represents book log entry'});

export const Book = z.object({
    title: z.string().meta({
        description: 'Name of the book',
        examples: ['The Three Body Problem', 'Utopia']
    }),
    author: z.array(reference('readingAuthors')).meta({description: 'List of authors that have written the book'}),
    createdAt: z.coerce.date().meta({
        description: 'Date at which the book has been added to the library',
        examples: ['2026-11-30', '2026-11-30T19:14:14']
    }),
    series: z.array(reference('readingSeries')).default([]).meta({description: 'List of series of which the book is part of'}),
    log: z.array(BookLog).default([]).meta({description: 'Reading log of the book'}),
    haveCopy: z.boolean().optional().meta({description: 'Whatever I have a physical copy of the book'})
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

export type CurrentBookStatus = {
    status: BookStatus
    progress: {
        at: Date|null
        state: number
    }
};

export function getBookStatus(book: z.infer<typeof Book>): CurrentBookStatus {
    const status: CurrentBookStatus = {
        status: BookStatus.NOT_READ,
        progress: {
            at: null,
            state: 0
        }
    };
    for (const logEntry of book.log) {
        if (logEntry.type === BookLogEntryType.START_READING) {
            status.status = BookStatus.READING;
            status.progress.at = logEntry.at ?? null;
            status.progress.state = 0;
        } else if (logEntry.type === BookLogEntryType.FINISH_READING) {
            status.status = BookStatus.READ;
            status.progress.at = logEntry.at;
            status.progress.state = 1;
        } else if (logEntry.type === BookLogEntryType.STOP_READING) {
            status.status = BookStatus.STOPPED_READING;
        } else if (logEntry.type === BookLogEntryType.PROGRESS) {
            status.progress.at = logEntry.at;
            status.progress.state = logEntry.state;
        }
    }
    return status;
}
