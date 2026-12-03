// Остатки пальмового масла по ключевым рынкам: текущие запасы с датой, подсветка высоких и низких, динамика.
import { fmtInt, fmtLongDate } from '@/lib/format';
import type { Locale } from '@/lib/i18n';
import type { StockCard, StockLevel } from '@/lib/stocks';
import type { StocksText } from '@/lib/dict-stocks';

const BADGE: Record<StockLevel, string> = {
  high: 'bg-stock-high-soft text-stock-high',
  low: 'bg-stock-low-soft text-stock-low',
  normal: 'bg-paper text-ink-2',
};
const BAR: Record<StockLevel, string> = { high: 'bg-stock-high', low: 'bg-stock-low', normal: 'bg-ink-3' };
const EDGE: Record<StockLevel, string> = { high: 'border-t-stock-high', low: 'border-t-stock-low', normal: 'border-t-rule' };

export default function PalmStocks({ cards, world, lang, t }: { cards: StockCard[]; world: { label: string; value: number } | null; lang: Locale; t: StocksText }) {
  if (!cards.length) return <p className="text-ink-2">{t.empty}</p>;
  const loc = lang === 'ru' ? 'ru-RU' : 'en-US';
  const pct = (v: number) => `${v.toLocaleString(loc, { maximumFractionDigits: 1 })}%`;
  const levelText: Record<StockLevel, string> = { high: t.high, low: t.low, normal: t.normal };
  return (
    <div className="grid gap-4">
      <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-2" aria-label="legend">
        {(['high', 'low', 'normal'] as const).map(l => (
          <li key={l} className="flex items-center gap-1.5"><span className={`inline-block h-2.5 w-2.5 rounded-sm ${BAR[l]}`} />{levelText[l]}</li>
        ))}
        <li className="text-ink-3">{t.legend}</li>
      </ul>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(c => {
          const max = Math.max(...c.history.map(h => h.value), 1);
          const up = (c.change ?? 0) > 0;
          return (
            <li key={c.name} className={`rounded-lg border border-rule border-t-4 bg-panel p-4 ${c.level ? EDGE[c.level] : ''}`}>
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-cond text-lg font-semibold">{c.name}</h3>
                {c.level && <span className={`rounded px-1.5 py-0.5 text-[11px] font-semibold ${BADGE[c.level]}`}>{levelText[c.level]}</span>}
              </div>
              <p className="mt-1 num text-2xl font-semibold">{fmtInt(c.stocks, lang)} <span className="text-sm font-normal text-ink-3">{t.unit}</span></p>
              <p className="text-xs text-ink-3">{t.asOf} {fmtLongDate(c.asOf, lang)} ({t.season} {c.asOfLabel})</p>
              <p className="text-xs text-ink-2 mt-1">
                {c.change != null && <span className={up ? 'text-up' : 'text-down'}>{up ? '▲' : '▼'} {pct(Math.abs(c.change))}</span>}
                {c.change != null && <span> {t.vsPrev}</span>}
              </p>
              {c.useRatio != null && (
                <p className="text-xs text-ink-2">{pct(c.useRatio)} {t.ofUse}{c.avgRatio != null && <span className="text-ink-3"> · {t.avg} {pct(c.avgRatio)}</span>}</p>
              )}
              {c.forecast != null && c.forecastLabel && (
                <p className="text-xs text-ink-2 mt-1">{t.forecast} {c.forecastLabel}: <span className="num font-medium text-ink">{fmtInt(c.forecast, lang)}</span> {t.unit}</p>
              )}
              <div className="mt-3 flex items-end gap-1.5 h-14" role="img" aria-label={c.history.map(h => `${h.label}: ${fmtInt(h.value, lang)}${h.level ? ` (${levelText[h.level]})` : ''}`).join('; ')}>
                {c.history.map(h => (
                  <div key={h.label} className="flex-1 flex flex-col items-center justify-end h-full" title={`${h.label}: ${fmtInt(h.value, lang)} ${t.unit}${h.level ? ` — ${levelText[h.level]}` : ''}`}>
                    <div
                      className={`w-full rounded-t-[2px] ${h.level ? BAR[h.level] : 'bg-rule'} ${h.forecast ? 'opacity-40' : ''} ${h.current ? 'ring-2 ring-ink ring-offset-1' : ''}`}
                      style={{ height: `${Math.max(4, (h.value / max) * 100)}%` }}
                    />
                  </div>
                ))}
              </div>
              <div className="flex gap-1.5 text-[10px] text-ink-3 mt-1">
                {c.history.map(h => <span key={h.label} className="flex-1 text-center">{h.label.slice(2, 4)}/{h.label.slice(-2)}</span>)}
              </div>
            </li>
          );
        })}
      </ul>
      {world && <p className="text-sm text-ink-2">{t.world} ({world.label}): <span className="num font-medium text-ink">{fmtInt(world.value, lang)}</span> {t.unit}</p>}
      <p className="text-xs text-ink-3">{t.limits}</p>
    </div>
  );
}
