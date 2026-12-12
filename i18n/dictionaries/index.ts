import type { Locale } from '../config';
import { en } from './en';
import { tr, type Dictionary } from './tr';

const dictionaries: Record<Locale, Dictionary> = { tr, en };

export const getDictionary = (lang: Locale): Dictionary => dictionaries[lang];

export type { Dictionary };
