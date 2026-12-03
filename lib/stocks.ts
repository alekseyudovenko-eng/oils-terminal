// lib/stocks.ts — текущие остатки пальмового масла по ключевым рынкам, по данным USDA PSD.
// «Текущие» = запасы на начало текущего маркетингового года (1 октября): это конец прошлого сезона,
// самая свежая фактическая точка в открытых данных USDA (помесячных остатков у USDA нет).
// Прогноз на конец текущего сезона показывается рядом, отдельно.
import { myLabel, type PsdRow } from './psd-meta';
import { ruCountry } from './psd-view';
import type { Locale } from './i18n';

/** Страны в порядке показа. Новые (ЕС, Пакистан и т. д.) появятся сами, как только USDA отдаст данные. */
export const STOCK_COUNTRIES = [
  'Malaysia', 'Indonesia', 'China', 'India',
  'European Union', 'Pakistan', 'Colombia', 'Thailand', 'Guatemala', 'United Arab Emirates', 'Kenya', 'Russia',
];

export type StockLevel = 'high' | 'low' | 'normal';

/** Порог отклонения запасов/потребления от среднего за доступные годы USDA (±15%). */
export const LEVEL_THRESHOLD = 0.15;

export type StockBar = { label: string; value: number; level: StockLevel | null; current: boolean; forecast: boolean };

export type StockCard = {
  name: string;
  asOf: string;              // дата актуальности, ISO: начало текущего маркетингового года
  asOfLabel: string;         // сезон, на конец которого это значение («2025/26»)
  stocks: number;            // текущие запасы, тыс. т
  prev: number | null;       // год назад (на ту же дату)
  change: number | null;     // к году назад, %
  useRatio: number | null;   // запасы / потребление, %
  avgRatio: number | null;   // среднее за доступные годы, %
  level: StockLevel | null;  // высокие / низкие / обычные
  forecast: number | null;   // прогноз USDA на конец текущего сезона
  forecastLabel: string | null;
  history: StockBar[];
};

export function buildStocks(rows: PsdRow[], lang: Locale, now = new Date()): { cards: StockCard[]; world: { label: string; value: number } | null } {
  const palm = rows.filter(r => r.commodity === 'palm');
  const cname = (n: string) => (lang === 'ru' ? ruCountry(n) : n === 'European Union' ? 'EU' : n);
  // Маркетинговый год пальмового масла начинается 1 октября.
  const curMY = now.getUTCMonth() >= 9 ? now.getUTCFullYear() : now.getUTCFullYear() - 1;
  const cards: StockCard[] = [];
  for (const country of STOCK_COUNTRIES) {
    const mine = palm.filter(r => r.country_name === country);
    const get = (y: number, a: PsdRow['attribute']) => mine.find(r => r.market_year === y && r.attribute === a)?.value ?? null;
    const years = mine.filter(r => r.attribute === 'ending_stocks').map(r => r.market_year).sort((a, b) => a - b);
    if (!years.length) continue;
    // Текущая точка: конец прошлого сезона; если её нет, берём самый свежий из доступных, не позже curMY.
    const pastYears = years.filter(y => y < curMY);
    const baseYear = pastYears.length ? pastYears[pastYears.length - 1] : years[0];
    const cur = get(baseYear, 'ending_stocks')!;
    const prev = get(baseYear - 1, 'ending_stocks');
    const ratioOf = (y: number) => {
      const s = get(y, 'ending_stocks');
      const c = get(y, 'consumption');
      return s != null && c ? s / c : null;
    };
    const ratios = years.map(ratioOf).filter((x): x is number => x != null);
    const avg = ratios.length >= 2 ? ratios.reduce((a, b) => a + b, 0) / ratios.length : null;
    const levelOf = (y: number): StockLevel | null => {
      const r = ratioOf(y);
      if (r == null || avg == null) return null;
      return r >= avg * (1 + LEVEL_THRESHOLD) ? 'high' : r <= avg * (1 - LEVEL_THRESHOLD) ? 'low' : 'normal';
    };
    const fy = years.includes(curMY) && baseYear < curMY ? curMY : null;
    const r0 = ratioOf(baseYear);
    cards.push({
      name: cname(country),
      asOf: `${baseYear + 1}-10-01`,
      asOfLabel: myLabel(baseYear),
      stocks: cur,
      prev,
      change: prev ? ((cur - prev) / prev) * 100 : null,
      useRatio: r0 != null ? r0 * 100 : null,
      avgRatio: avg != null ? avg * 100 : null,
      level: levelOf(baseYear),
      forecast: fy != null ? get(fy, 'ending_stocks') : null,
      forecastLabel: fy != null ? myLabel(fy) : null,
      history: years.map(y => ({ label: myLabel(y), value: get(y, 'ending_stocks')!, level: levelOf(y), current: y === baseYear, forecast: y >= curMY })),
    });
  }
  const w = palm.filter(r => r.country_code === 'WORLD' && r.attribute === 'ending_stocks' && r.market_year < curMY).sort((a, b) => b.market_year - a.market_year)[0];
  return { cards, world: w ? { label: myLabel(w.market_year), value: w.value } : null };
}
