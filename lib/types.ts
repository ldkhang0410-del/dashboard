export type Locale = 'en' | 'vi';

/** Every user-facing string carries both locales; TS enforces completeness. */
export type LocalizedString = { en: string; vi: string };
