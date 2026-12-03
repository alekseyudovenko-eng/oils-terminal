'use client';
// Запасы пальмового масла по рынкам: карточки со сравнением, график по годам (наведение/фокус), % к потреблению.
import { useState } from 'react';
import { fmtInt, fmtSigned } from '@/lib/format';
import type { Locale } from '@/lib/i18n';
import type { StocksText } from '@/lib/dict-stocks';
import type { StockView } from '@/lib/palm-stocks';

export default function PalmStocks({ data, lang, t }: { data: StockView; lang: Locale; t: StocksText }) {
  const [sel, setSel] = useState(data.markets[0]?.id ?? '');
  const [hover, setHover] = useState<number | null>(null);
  const m = data.markets.find(x => x.id === sel) ?? data.markets[0];
  if (!m) return null;
  const n = (v: number) => fmtInt(v, lang);
  const lastOf = (x: typeof m) => x.years[x.years.length - 1];
  const maxLatest = Math.max(...data.markets.map(x => lastOf(x).stocks));
  const maxYear = Math.max(...m.years.map(y => y.year));
  const W = 560, H = 220, PL = 8, PB = 34, PT = 22;
  const max = Math.max(...m.years.map(y => y.stocks)) * 1.1 || 1;
  const bw = (W - PL * 2) / m.years.length;
  const act = hover ?? m.years.length - 1;
  const cur = m.years[act], prev = m.years[act - 1];
  const delta = prev ? cur.stocks - prev.stocks : null;
  const deltaPct = prev && prev.stocks ? (delta! / prev.stocks) * 100 : null;
  const worldY = data.world.find(w => w.year === cur.year);
  const tag = (y: number) => (y === maxYear ? t.forecast : t.estimate);

  return (
    <div className="grid gap-5">
      <ul className="grid gap-3 grid-cols-2 lg:grid-cols-4">
        {data.markets.map(x => {
          const l = lastOf(x), p = x.years[x.years.length - 2];
          const d = p ? ((l.stocks - p.stocks) / p.stocks) * 100 : null;
          const on = x.id === m.id;
          return (
            <li key={x.id}>
              <button type="button" onClick={() => { setSel(x.id); setHover(null); }} aria-pressed={on}
                className={`w-full text-left rounded border p-3 transition hover:-translate-y-0.5 hover:border-gold ${on ? 'border-gold bg-gold-soft/50 shadow-sm' : 'border-rule bg-panel'}`}>
                <span className="block text-sm text-ink">{x.name}</span>
                <span className="block font-cond text-2xl font-semibold num">{n(l.stocks)} <span className="text-xs font-normal text-ink-3">{t.unit}</span></span>
                <span className={`block text-xs num ${d == null ? 'text-ink-3' : d >= 0 ? 'text-up' : 'text-down'}`}>{d == null ? '—' : `${fmtSigned(d, 1, lang)}% ${t.vsPrev}`}</span>
                <span className="mt-2 block h-1.5 rounded bg-rule" aria-hidden="true"><span className="block h-1.5 rounded bg-gold" style={{ width: `${(l.stocks / maxLatest) * 100}%` }} /></span>
                <span className="block text-[11px] text-ink-3 mt-1">{l.label} · {tag(l.year)}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] items-start">
        <figure>
          <figcaption className="font-cond text-lg font-semibold mb-1">{m.name}: {t.title.toLowerCase()}, {t.unit}</figcaption>
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={`${t.chartAria}: ${m.name}`} onMouseLeave={() => setHover(null)}>
            <line x1={PL} x2={W - PL} y1={H - PB} y2={H - PB} stroke="var(--rule)" />
            {m.years.map((y, i) => {
              const h = (y.stocks / max) * (H - PB - PT);
              const x0 = PL + i * bw + bw * 0.18, w = bw * 0.64;
              const on = i === act;
              return (
                <g key={y.year} tabIndex={0} role="button" aria-label={`${y.label}: ${n(y.stocks)} ${t.unit}`}
                  onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)} onBlur={() => setHover(null)} className="cursor-pointer outline-none">
                  <rect x={PL + i * bw} y={0} width={bw} height={H - PB} fill="transparent" />
                  <rect x={x0} y={H - PB - h} width={w} height={h} rx="2" fill="var(--gold)" opacity={on ? 1 : 0.55} strokeDasharray={y.year === maxYear ? '4 3' : undefined} stroke={y.year === maxYear ? 'var(--ink-2, #555)' : 'none'} />
                  <text x={x0 + w / 2} y={H - PB - h - 6} textAnchor="middle" fontSize="13" fill="currentColor" className="num">{n(y.stocks)}</text>
                  <text x={x0 + w / 2} y={H - 12} textAnchor="middle" fontSize="12" fill="currentColor" opacity="0.7">{y.label}</text>
                </g>
              );
            })}
          </svg>
          <p className="text-xs text-ink-3 mt-1">{t.year}. {t.forecast}: {lastOf(m).label}.</p>
        </figure>

        <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm rounded border border-rule bg-panel p-4">
          <div className="col-span-2"><dt className="text-xs text-ink-3">{t.year}</dt><dd className="font-cond text-xl font-semibold">{cur.label} <span className="text-xs font-normal text-ink-3">{tag(cur.year)}</span></dd></div>
          <div><dt className="text-xs text-ink-3">{t.stocks}</dt><dd className="num font-medium">{n(cur.stocks)} {t.unit}</dd></div>
          <div><dt className="text-xs text-ink-3">{t.change}</dt><dd className={`num font-medium ${delta == null ? '' : delta >= 0 ? 'text-up' : 'text-down'}`}>{delta == null ? '—' : `${fmtSigned(delta, 0, lang)} (${fmtSigned(deltaPct, 1, lang)}%)`}</dd></div>
          <div title={t.ratioHint}><dt className="text-xs text-ink-3">{t.ratio}</dt><dd className="num font-medium">{cur.ratio == null ? '—' : `${fmtSigned(cur.ratio, 1, lang).replace('+', '')}%`}</dd></div>
          <div><dt className="text-xs text-ink-3">{t.shareOfWorld}</dt><dd className="num font-medium">{worldY ? `${fmtSigned((cur.stocks / worldY.stocks) * 100, 1, lang).replace('+', '')}%` : '—'}</dd></div>
          {worldY && <div className="col-span-2"><dt className="text-xs text-ink-3">{t.world}</dt><dd className="num">{n(worldY.stocks)} {t.unit}</dd></div>}
          <p className="col-span-2 text-xs text-ink-3">{t.ratioHint}</p>
        </dl>
      </div>
    </div>
  );
}
