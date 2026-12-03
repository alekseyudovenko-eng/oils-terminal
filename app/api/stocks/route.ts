// /api/stocks — запись текущих остатков на конец месяца (только открытые публичные релизы).
// POST, доступ: CRON_SECRET. Тело JSON (один объект или массив):
// { "country": "ID", "oil": "palm", "month": "2026-09", "stocks_t": 2210000, "source": "GAPKI",
//   "source_url": "https://…", "released_on": "2026-11-09", "note": "…" }
import { NextResponse } from 'next/server';
import { revalidateTag } from 'next/cache';
import { isCronAuthorized } from '@/lib/auth';
import { getFreshDb as getDb } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  if (!isCronAuthorized(request)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  let b: any;
  try { b = await request.json(); } catch { return NextResponse.json({ success: false, error: 'body must be JSON' }, { status: 400 }); }
  const rows: Record<string, unknown>[] = [];
  for (const x of Array.isArray(b) ? b : [b]) {
    if (!/^[A-Z]{2}$/.test(String(x?.country || ''))) return NextResponse.json({ success: false, error: 'country: ISO2, например ID' }, { status: 400 });
    if (!/^\d{4}-\d{2}$/.test(String(x?.month || ''))) return NextResponse.json({ success: false, error: 'month: YYYY-MM' }, { status: 400 });
    if (!/^https:\/\//.test(String(x?.source_url || '')) || !x?.source) return NextResponse.json({ success: false, error: 'source и source_url (https) обязательны' }, { status: 400 });
    const v = Number(x.stocks_t);
    if (!Number.isFinite(v) || v <= 0) return NextResponse.json({ success: false, error: 'stocks_t: тонны, число > 0' }, { status: 400 });
    rows.push({ country: x.country, oil: x.oil || 'palm', month: `${x.month}-01`, stocks_t: v, source: x.source, source_url: x.source_url, released_on: x.released_on || null, note: x.note || null, updated_at: new Date().toISOString() });
  }
  const db = getDb();
  if (!db) return NextResponse.json({ success: false, error: 'no database' }, { status: 500 });
  const { error } = await db.from('stocks_current').upsert(rows, { onConflict: 'country,oil,month' });
  if (error) return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  revalidateTag('stocks-current');
  return NextResponse.json({ success: true, written: rows.length });
}
