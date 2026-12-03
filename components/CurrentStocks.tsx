// Текущие остатки на конец месяца: последнее значение, изменение к прошлому месяцу, источник и дата.
import { fmtInt, fmtSigned } from '@/lib/format';
import type { Locale } from '@/lib/i18n';
import type { StocksText } from '@/lib/dict-stocks';
import type { CurrentStock } from '@/lib/stocks-current';
import { STOCK_MARKETS } from '@/lib/palm-stocks';

const CUR_MARKETS = ['MY', 'ID', 'IN', 'CN'];

function Bars({ values }: { values: number[] }) {
  const max = Math.max(...values) || 1;
  return (
    <svg viewBox="0 0 120 28" className="w-full h-7" aria-hidden="true" preserveAspectRatio="none">
      {values.map((v, i) => { const w = 120 / values.length; const h = Math.max(2, (v / max) * 26); return <rect key={i} x={i * w + 2} y={28 - h} width={w - 4} height={h} rx="1.5" fill="var(--gold)" opacity={i === values.length - 1 ? 1 : 0.5} />; })}
    </svg>
  );
}

export default function CurrentStocks({ rows, names, lang, t }: { rows: CurrentStock[]; names: Record<string, string>; lang: Locale; t: StocksText }) {
  const month = (m: string) => new Date(m + 'T00:00:00Z').toLocaleDateString(lang === 'ru' ? 'ru-RU' : lang === 'en' ? 'en-GB' : lang === 'ms' ? 'ms-MY' : lang === 'uz' ? 'uz-UZ' : 'kk-KZ', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  return (
    <ul className="grid gap-3 grid-cols-2 lg:grid-cols-4">
      {CUR_MARKETS.map(id => {
        const mine = rows.filter(r => r.country === id).sort((a, b) => a.month.localeCompare(b.month));
        const last = mine[mine.length - 1], prev = mine[mine.length - 2];
        const name = names[id] ?? STOCK_MARKETS.find(m => m.id === id)?.usda ?? id;
        const d = last && prev ? ((last.stocks_t - prev.stocks_t) / prev.stocks_t) * 100 : null;
        return (
          <li key={id} className="rounded border border-rule bg-panel p-3">
            <span className="block text-sm text-ink">{name}</span>
            {last ? (<>
              <span className="block font-cond text-2xl font-semibold num">{fmtInt(last.stocks_t / 1000, lang)} <span className="text-xs font-normal text-ink-3">{t.unit}</span></span>
              <span className={`block text-xs num ${d == null ? 'text-ink-3' : d >= 0 ? 'text-up' : 'text-down'}`}>{d == null ? '—' : `${fmtSigned(d, 1, lang)}% ${t.mom}`}</span>
              <span className="mt-2 block"><Bars values={mine.slice(-6).map(r => r.stocks_t)} /></span>
              <span className="block text-[11px] text-ink-3 mt-1">{t.endOf}: {month(last.month)}</span>
              <a href={last.source_url} target="_blank" rel="noopener noreferrer" className="block text-[11px] text-ink-3 underline underline-offset-2 hover:text-gold">{t.src}: {last.source}</a>
            </>) : (
              <span className="block text-sm text-ink-3 mt-2">{t.noData}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
