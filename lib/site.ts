// lib/site.ts — адрес сайта и метаданные для поисковиков (canonical, hreflang).
import type { Metadata } from 'next';
import { DEFAULT_LOCALE, LOCALES, localePath, type Locale } from './i18n';

export const SITE_URL = (process.env.SITE_URL || 'https://imaoils.vercel.app').replace(/\/+$/, '');

/** Локаль для OpenGraph. */
export const OG_LOCALE: Record<Locale, string> = { ru: 'ru_RU', en: 'en_GB', uz: 'uz_UZ', kk: 'kk_KZ', ms: 'ms_MY' };

/** canonical текущей версии и ссылки hreflang на все языки (x-default — русская). */
export function pageAlternates(path: string, lang: Locale, only?: readonly Locale[]): Metadata['alternates'] {
  const languages: Record<string, string> = {};
  for (const l of only ?? LOCALES) languages[l] = localePath(l, path);
  languages['x-default'] = localePath(DEFAULT_LOCALE, path);
  return { canonical: localePath(lang, path), languages };
}

export const SITE_NAME = 'Oils Terminal';

/** Языки, в которых страницы новостей отдаются поисковикам (остальные — noindex, чтобы не плодить почти-дубли). */
export const NEWS_INDEX_LOCALES = ['ru', 'en'] as const satisfies readonly Locale[];

/**
 * OpenGraph страницы. В Next дочерний сегмент заменяет openGraph целиком,
 * поэтому страницы с собственным заголовком собирают его через эту функцию.
 */
export function openGraphFor(lang: Locale, title: string, description: string): Metadata['openGraph'] {
  return {
    type: 'website',
    siteName: 'Oils Terminal · IMA',
    title,
    description,
    locale: OG_LOCALE[lang],
    // Картинка Daily Snapshot (1080×1350) с котировками и главными новостями дня.
    images: [{ url: '/api/snapshot', width: 1080, height: 1350, alt: 'IMA Daily Snapshot' }],
  };
}
