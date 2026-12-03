// lib/stocks.ts — остатки (конечные запасы) пальмового масла по ключевым рынкам, по данным USDA PSD.
import { myLabel, type PsdRow } from './psd-meta';
import { ruCountry } from './psd-view';
import type { Locale } from './i18n';

/** Страны в порядке показа. Следующие (ЕС, Пакистан и т. д.) показываются, как только появятся в данных USDA. */
export const STOCK_COUNTRIES = [
  'Malaysia', 'Indonesia', 'China', 'India',
  'European Union', 'Pakistan', 'Colombia', 'Thailand', 'Guatemala', 'United Arab Emirates', 'Kenya', 'Russia',
];

export type StockCard = {
  name: string;
  year: number;
  label: string;          // «2025/26»
  stocks: number;         // тыс. т
  prev: number | null;    // прошлый сезон
  change: number | null;  // изменение, %
  useRatio: number | null; // запасы / потребление, %
  history: { label: string; value: number; current: boolean }[];
};

export function buildStocks(rows: PsdRow[], lang: Locale): { cards: StockCard[]; world: { label: string; value: number } | null } {
  const palm = rows.filter(r => r.commodity === 'palm');
  const cname = (n: string) => (lang === 'ru' ? ruCountry(n) : n === 'European Union' ? 'EU' : n);
  const cards: StockCard[] = [];
  for (const country of STOCK_COUNTRIES) {
    const mine = palm.filter(r => r.country_name === country);
    const stocks = mine.filter(r => r.attribute === 'ending_stocks');
    if (!stocks.length) continue;
    const years = stocks.map(s => s.market_year).sort((a, b) => a - b);
    const year = years[years.length - 1];
    const get = (y: number, a: PsdRow['attribute']) => mine.find(r => r.market_year === y && r.attribute === a)?.value ?? null;
    const cur = get(year, 'ending_stocks')!;
    const prev = get(year - 1, 'ending_stocks');
    const cons = get(year, 'consumption');
    cards.push({
      name: cname(country), year, label: myLabel(year), stocks: cur, prev,
      change: prev ? ((cur - prev) / prev) * 100 : null,
      useRatio: cons ? (cur / cons) * 100 : null,
      history: years.map(y => ({ label: myLabel(y), value: get(y, 'ending_stocks')!, current: y === year })),
    });
  }
  const w = palm.filter(r => r.country_code === 'WORLD' && r.attribute === 'ending_stocks').sort((a, b) => b.market_year - a.market_year)[0];
  return { cards, world: w ? { label: myLabel(w.market_year), value: w.value } : null };
}
