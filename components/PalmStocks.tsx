// Остатки пальмового масла по ключевым рынкам: текущий сезон, динамика и запасы к потреблению.
import { fmtInt } from '@/lib/format';
import type { Locale } from '@/lib/i18n';
import type { StockCard } from '@/lib/stocks';
import type { StocksText } from '@/lib/dict-stocks';

export default function PalmStocks({ cards, world, lang, t }: { cards: StockCard[]; world: { label: string; value: number } | null; lang: Locale; t: StocksText }) {
  if (!cards.length) return <p className="text-ink-2">{t.empty}</p>;
  const pct = (v: number) => `${v.toLocaleString(lang === 'ru' ? 'ru-RU' : 'en-US', { maximumFractionDigits: 1 })}%`;
  return (
    <div className="grid gap-4">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(c => {
          const max = Math.max(...c.history.map(h => h.value), 1);
          const up = (c.change ?? 0) > 0;
          return (
            <li key={c.name} className="rounded-lg border border-rule bg-panel p-4">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-cond text-lg font-semibold">{c.name}</h3>
                <span className="text-xs text-ink-3">{c.label}</span>
              </div>
              <p className="mt-1 num text-2xl font-semibold">{fmtInt(c.stocks, lang)} <span className="text-sm font-normal text-ink-3">{t.unit}</span></p>
              <p className="text-xs text-ink-2 mt-0.5">
                {c.change != null && <span className={up ? 'text-up' : 'text-down'}>{up ? '▲' : '▼'} {pct(Math.abs(c.change))}</span>}
                {c.change != null && <span> {t.vsPrev}</span>}
              </p>
              {c.useRatio != null && <p className="text-xs text-ink-2">{pct(c.useRatio)} {t.ofUse}</p>}
              <div className="mt-3 flex items-end gap-1.5 h-14" role="img" aria-label={c.history.map(h => `${h.label}: ${fmtInt(h.value, lang)}`).join('; ')}>
                {c.history.map(h => (
                  <div key={h.label} className="flex-1 flex flex-col items-center justify-end h-full" title={`${h.label}: ${fmtInt(h.value, lang)} ${t.unit}`}>
                    <div className={`w-full rounded-t-[2px] ${h.current ? 'bg-gold' : 'bg-rule'}`} style={{ height: `${Math.max(4, (h.value / max) * 100)}%` }} />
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
    </div>
  );
}
