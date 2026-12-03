// lib/dict-sentiment.ts — подписи оценки новостей по влиянию на рынок.
import type { Locale } from './i18n';

export type SentimentText = { all: string; bullish: string; bearish: string; neutral: string; filter: string; hint: string };

export const SENTIMENT: Record<Locale, SentimentText> = {
  ru: { all: 'Все', bullish: 'Bullish', bearish: 'Bearish', neutral: 'Нейтрально', filter: 'Фильтр по влиянию на рынок', hint: 'Bullish — новость поддерживает рост цен, Bearish — давит на цены.' },
  en: { all: 'All', bullish: 'Bullish', bearish: 'Bearish', neutral: 'Neutral', filter: 'Filter by market impact', hint: 'Bullish supports higher prices, Bearish weighs on prices.' },
  uz: { all: 'Barchasi', bullish: 'Bullish', bearish: 'Bearish', neutral: 'Neytral', filter: 'Bozorga taʼsiri boʻyicha filtr', hint: 'Bullish — narxlar oshishini qoʻllab-quvvatlaydi, Bearish — narxlarga bosim qiladi.' },
  kk: { all: 'Барлығы', bullish: 'Bullish', bearish: 'Bearish', neutral: 'Бейтарап', filter: 'Нарыққа әсері бойынша сүзгі', hint: 'Bullish — бағаның өсуін қолдайды, Bearish — бағаға қысым жасайды.' },
  ms: { all: 'Semua', bullish: 'Bullish', bearish: 'Bearish', neutral: 'Neutral', filter: 'Tapis mengikut kesan pasaran', hint: 'Bullish menyokong kenaikan harga, Bearish menekan harga.' },
};
