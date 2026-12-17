import {Language} from "@/dto/core/language.ts";

export const defaultLang = Language.EN;

export const languages: Record<Language, string> = {
    [Language.CS]: 'Čeština',
    [Language.EN]: 'English',
};

const en = {
    'book.language': 'Language',
    'book.history': 'History',
    'book.history.addedToLibrary': 'Added to library',
    'book.history.beganToRead': 'Began to read',
    'book.history.finishedReading': 'Finished reading',
    'book.history.gainedCopy': 'Gained copy',
    'book.history.stoppedReading': 'Stopped reading',
    'book.noCover': 'no cover',
    'book.progress': (state: number, at: Date|null) => at == null ? `${(state * 100).toFixed()} %` : `${(state * 100).toFixed()} % as of ${at.toISOString().split('T')[0]}`,
    'book.rating': 'Rating',
    'book.timeSpentReading': 'Time spent reading',
    'language.en': 'English',
    'language.cs': 'Czech',
    'language.label': 'Language',
    'nav.home': 'Home',
    'nav.blog': 'Blog',
    'nav.notes': 'Notes',
    'nav.ideas': 'Ideas',
    'nav.library': 'Library',
    'page.library.title': 'Library',
    'reading.beganToReadButStopped': 'Began ot read, but stopped reading',
    'reading.currentlyNotReadingAnything': 'I am not reading any book right now',
    'reading.currentlyReading': 'Currently reading',
    'reading.haveRead': 'Have read',
    'reading.wantToRead': 'Want to read',
    'time.hours': 'hours',
};

export const ui: Record<Language, typeof en> = {
    en: en,
    cs: {
        'book.language': 'Jazyk',
        'book.history': 'Historie',
        'book.history.addedToLibrary': 'Přidáno do knihovny',
        'book.history.beganToRead': 'Začal jsem číst',
        'book.history.finishedReading': 'Dočetl jsem',
        'book.history.gainedCopy': 'Získal jsem kopii',
        'book.history.stoppedReading': 'Přestal jsem číst',
        'book.noCover': 'bez obálky',
        'book.progress': (state: number, at: Date|null) => at == null ? `${(state * 100).toFixed()} %` : `${(state * 100).toFixed()} % k ${at.toISOString().split('T')[0]}`,
        'book.rating': 'Hodnocení',
        'book.timeSpentReading': 'Doba čtení',
        'language.en': 'angličtina',
        'language.cs': 'čeština',
        'language.label': 'Jazyk',
        'nav.home': 'Domů',
        'nav.blog': 'Blog',
        'nav.notes': 'Poznámky',
        'nav.ideas': 'Nápady',
        'nav.library': 'Knihovna',
        'page.library.title': 'Knihovna',
        'reading.beganToReadButStopped': 'Začal jsem číst, ale nedočetl',
        'reading.currentlyNotReadingAnything': 'Právě nečtu žádnou knihu',
        'reading.currentlyReading': 'Právě čtu',
        'reading.haveRead': 'Přečetl jsem',
        'reading.wantToRead': 'Chci přečíst',
        'time.hours': 'hodin',
    }
} as const;

