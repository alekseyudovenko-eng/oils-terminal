// Кокосовое масло (CNO): последняя месячная цена World Bank, изменение и график за 3 года (SVG, без библиотек).
import Change from './Change';
import { fmtInt } from '@/lib/format';
import { INTL, type Locale } from '@/lib/i18n';
import { CNO_PAGE, CNO_SOURCE, type Cno } from '@/lib/cno';
import type { CnoText } from '@/lib/dict-cno';

export default function CnoCard({ cno, lang, t }: { cno: Cno; lang: Locale; t: CnoText }) {
  const pts = cno.points.slice(-36);
  const W = 640, H = 140, P = 6;
  const vals = pts.map(p => p.v);
  const min = Math.min(...vals), max = Math.max(...vals), span = max - min || 1;
  const x = (i: number) => P + (i / (pts.length - 1)) * (W - 2 * P);
  const y = (v: number) => P + (1 - (v - min) / span) * (H - 2 * P);
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(p.v).toFixed(1)}`).join(' ');
  const mLabel = (m: string) => new Date(`${m}-01T00:00:00Z`).toLocaleDateString(INTL[lang], { month: 'short', year: 'numeric', timeZone: 'UTC' });
  const hi = pts.reduce((a, b) => (b.v > a.v ? b : a)), lo = pts.reduce((a, b) => (b.v < a.v ? b : a));
  return (
    <div className="mt-8 rounded-lg border border-rule bg-panel p-4" id="cno">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="font-cond text-lg font-semibold">{t.title}</h3>
        <span className="text-xs text-ink-3">{mLabel(cno.latest.m)}</span>
      </div>
      <div className="mt-1 flex flex-wrap items-baseline gap-x-6 gap-y-1">
        <p className="num text-2xl font-semibold">{fmtInt(cno.latest.v, lang)} <span className="text-sm font-normal text-ink-3">{t.unit}</span></p>
        <p className="text-sm text-ink-2">{cno.momPct != null && <><Change value={cno.momPct} arrow lang={lang} /> {t.mom}</>}</p>
        <p className="text-sm text-ink-2">{cno.yoyPct != null && <><Change value={cno.yoyPct} arrow lang={lang} /> {t.yoy}</>}</p>
      </div>
      {pts.length >= 2 && (
        <figure className="mt-3">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-36" role="img"
            aria-label={`${t.chart}: ${mLabel(pts[0].m)} ${fmtInt(pts[0].v, lang)} → ${mLabel(cno.latest.m)} ${fmtInt(cno.latest.v, lang)}`}>
            <path d={d} fill="none" stroke="var(--gold)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            <circle cx={x(pts.length - 1)} cy={y(cno.latest.v)} r="3.5" fill="var(--gold)" />
          </svg>
          <figcaption className="mt-1 flex flex-wrap justify-between gap-x-4 text-xs text-ink-3 num">
            <span>{mLabel(pts[0].m)}</span>
            <span>{t.peak}: {fmtInt(hi.v, lang)} ({mLabel(hi.m)}) · {t.low}: {fmtInt(lo.v, lang)} ({mLabel(lo.m)})</span>
            <span>{mLabel(cno.latest.m)}</span>
          </figcaption>
        </figure>
      )}
      <p className="mt-3 text-xs text-ink-3">
        {t.note} {t.source}: <a href={CNO_PAGE} className="underline decoration-rule underline-offset-2 hover:text-gold" rel="noopener noreferrer">{CNO_SOURCE}</a>, «{cno.description}».
      </p>
    </div>
  );
}
