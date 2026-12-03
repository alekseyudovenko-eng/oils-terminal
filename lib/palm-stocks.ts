// lib/palm-stocks.ts — запасы (ending stocks) пальмового масла по ключевым рынкам.
// Источник: USDA FAS PSD (открытые данные), уже загружены в таблицу psd_balances (/api/cron/usda-sync).
// Закрытые источники (GTT, Oil World, MPOB) сюда не подмешиваем — только для Lab.
// Чтобы добавить рынок, поставьте enabled: true — данные по ним уже в PSD.
import { WORLD, myLabel, type PsdRow } from './psd-meta';
import { ruCountry } from './psd-view';
import type { Locale } from './i18n';

export const STOCK_MARKETS: { id: string; usda: string; enabled: boolean }[] = [
  { id: 'MY', usda: 'Malaysia', enabled: true },
  { id: 'ID', usda: 'Indonesia', enabled: true },
  { id: 'CN', usda: 'China', enabled: true },
  { id: 'IN', usda: 'India', enabled: true },
  // Следующая очередь:
  { id: 'EU', usda: 'European Union', enabled: false },
  { id: 'PK', usda: 'Pakistan', enabled: false },
  { id: 'CO', usda: 'Colombia', enabled: false },
  { id: 'TH', usda: 'Thailand', enabled: false },
  { id: 'GT', usda: 'Guatemala', enabled: false },
  { id: 'AE', usda: 'United Arab Emirates', enabled: false },
  { id: 'KE', usda: 'Kenya', enabled: false },
  { id: 'RU', usda: 'Russia', enabled: false },
];

export type StockYear = { year: number; label: string; stocks: number; use: number | null; ratio: number | null };
export type StockMarket = { id: string; name: string; years: StockYear[] };
export type StockView = { markets: StockMarket[]; world: { year: number; label: string; stocks: number }[] };

export function buildPalmStocks(rows: PsdRow[], lang: Locale): StockView {
  const palm = rows.filter(r => r.commodity === 'palm');
  const markets: StockMarket[] = [];
  for (const m of STOCK_MARKETS.filter(x => x.enabled)) {
    const mine = palm.filter(r => r.country_name === m.usda || (m.usda === 'European Union' && r.country_name === 'EU-27'));
    const years = Array.from(new Set(mine.filter(r => r.attribute === 'ending_stocks').map(r => r.market_year))).sort((a, b) => a - b);
    const out: StockYear[] = years.map(y => {
      const v = (a: PsdRow['attribute']) => mine.find(r => r.market_year === y && r.attribute === a)?.value;
      const stocks = v('ending_stocks')!;
      const c = v('consumption'), e = v('exports');
      const use = c != null ? c + (e ?? 0) : null;
      return { year: y, label: myLabel(y), stocks, use, ratio: use ? (stocks / use) * 100 : null };
    });
    if (out.length) markets.push({ id: m.id, name: lang === 'ru' ? ruCountry(m.usda) : m.usda === 'European Union' ? 'EU' : m.usda, years: out });
  }
  const world = palm.filter(r => r.country_code === WORLD && r.attribute === 'ending_stocks')
    .sort((a, b) => a.market_year - b.market_year)
    .map(r => ({ year: r.market_year, label: myLabel(r.market_year), stocks: r.value }));
  return { markets, world };
}
