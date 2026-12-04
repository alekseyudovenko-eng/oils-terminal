// /api/shorts/weekly — вертикальная карточка «Price of the week» (1080×1920 PNG) для YouTube Shorts.
// Только просмотр, ничего не публикует. Данные те же, что на сайте (кэш котировок). Сборка ролика — docs/youtube-shorts.md.
import { ImageResponse } from 'next/og';
import { getQuotes } from '@/lib/quotes';
import { loadFonts } from '@/lib/snapshot';

export const dynamic = 'force-dynamic';

const ORANGE = '#fb8b1e', UP = '#4ade80', DOWN = '#ff5a4f', MUTED = '#9a9a9a';
const fmt = (v: number, d = 0) => v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const pct = (v: number | null | undefined) => (v == null ? '—' : `${v >= 0 ? '+' : '-'}${Math.abs(v).toFixed(2)}%`);
const col = (v: number | null | undefined) => (v == null || Math.abs(v) < 0.05 ? MUTED : v > 0 ? UP : DOWN);

export async function GET() {
  const [qs, fonts] = await Promise.all([getQuotes(), loadFonts()]);
  const q = (id: string) => qs.quotes.find(x => x.id === id);
  const fcpo = q('fcpo'), brent = q('brent'), zl = q('zl');
  const day = new Date(qs.fetchedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  const Row = ({ label, value, ch }: { label: string; value: string; ch: number | null | undefined }) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '34px 0', borderBottom: '1px solid #2a2a2a' }}>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ color: '#fff', fontSize: 40, fontWeight: 700 }}>{label}</div>
        <div style={{ color: MUTED, fontSize: 26, marginTop: 6 }}>{value}</div>
      </div>
      <div style={{ color: col(ch), fontSize: 46, fontWeight: 800 }}>{pct(ch)}</div>
    </div>
  );
  const image = new ImageResponse(
    (
      <div style={{ width: 1080, height: 1920, display: 'flex', flexDirection: 'column', background: '#000', color: '#e6e6e6', fontFamily: 'Inter', padding: '120px 70px 90px' }}>
        <div style={{ color: ORANGE, fontSize: 30, fontWeight: 800, letterSpacing: 4 }}>IMA OILS · PRICE OF THE WEEK</div>
        <div style={{ color: MUTED, fontSize: 28, marginTop: 14 }}>{day}</div>
        <div style={{ color: '#fff', fontSize: 52, fontWeight: 800, marginTop: 120 }}>Palm oil, FCPO</div>
        <div style={{ display: 'flex', alignItems: 'baseline', marginTop: 20 }}>
          <div style={{ color: '#fff', fontSize: 190, fontWeight: 800, letterSpacing: -4 }}>{fcpo?.price != null ? fmt(fcpo.price) : '—'}</div>
          <div style={{ color: MUTED, fontSize: 40, marginLeft: 16 }}>MYR/t</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', marginTop: 24 }}>
          <div style={{ color: col(fcpo?.perfW), fontSize: 110, fontWeight: 800 }}>{pct(fcpo?.perfW)}</div>
          <div style={{ color: MUTED, fontSize: 36, marginLeft: 18 }}>over 7 days</div>
        </div>
        <div style={{ color: MUTED, fontSize: 30, marginTop: 14 }}>
          {`1 month ${pct(fcpo?.perf1M)}${fcpo?.usdT != null ? `  ·  US$${fmt(fcpo.usdT)}/t` : ''}`}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', marginTop: 110, borderTop: `3px solid ${ORANGE}` }}>
          <Row label="Brent crude" value={brent?.price != null ? `$${fmt(brent.price, 2)}/bbl · 7 days` : ''} ch={brent?.perfW} />
          <Row label="Soyoil CBOT" value={zl?.price != null ? `${fmt(zl.price, 2)} c/lb · 7 days` : ''} ch={zl?.perfW} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', marginTop: 'auto' }}>
          <div style={{ color: '#fff', fontSize: 34, fontWeight: 700 }}>Daily snapshots: t.me/oilpalm</div>
          <div style={{ color: ORANGE, fontSize: 30, fontWeight: 700, marginTop: 10 }}>imaoils.vercel.app · Delayed quotes</div>
        </div>
      </div>
    ),
    { width: 1080, height: 1920, fonts },
  );
  const png = await image.arrayBuffer();
  return new Response(png, { headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=300, s-maxage=900' } });
}
