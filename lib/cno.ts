// lib/cno.ts — кокосовое масло (CNO): месячные цены World Bank Commodity Price Data (The Pink Sheet).
// Открытый источник, без дневных котировок. Файл «Monthly prices» (xlsx) читаем на сервере и кэшируем на сутки.
// Без внешних зависимостей: xlsx — это zip, нужные части (sharedStrings, лист) читаем через node:zlib.
// Если источник недоступен или формат изменился — возвращаем null, блок на сайте просто не показывается.
import { inflateRawSync } from 'node:zlib';
import { unstable_cache } from 'next/cache';
import { rethrowIfNextInternal } from './next-errors';

export const CNO_SOURCE = 'World Bank, Commodity Price Data (The Pink Sheet)';
export const CNO_PAGE = 'https://www.worldbank.org/en/research/commodity-markets';
const DEFAULT_XLSX = 'https://thedocs.worldbank.org/en/doc/74e8be41ceb20fa0da750cda2f6b9e4e-0050012026/related/CMO-Historical-Data-Monthly.xlsx';

export type CnoPoint = { m: string; v: number }; // m = 'YYYY-MM', v = USD/т
export type Cno = { points: CnoPoint[]; latest: CnoPoint; momPct: number | null; yoyPct: number | null; description: string };

// ---------- минимальный разбор zip/xlsx ----------
export function unzip(buf: Buffer): Map<string, Buffer> {
  const out = new Map<string, Buffer>();
  let eocd = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 70000); i--) if (buf.readUInt32LE(i) === 0x06054b50) { eocd = i; break; }
  if (eocd < 0) throw new Error('не zip');
  const count = buf.readUInt16LE(eocd + 10);
  let p = buf.readUInt32LE(eocd + 16);
  for (let n = 0; n < count; n++) {
    if (buf.readUInt32LE(p) !== 0x02014b50) throw new Error('битый zip');
    const method = buf.readUInt16LE(p + 10), csize = buf.readUInt32LE(p + 20);
    const nlen = buf.readUInt16LE(p + 28), xlen = buf.readUInt16LE(p + 30), clen = buf.readUInt16LE(p + 32);
    const lho = buf.readUInt32LE(p + 42);
    const name = buf.toString('utf8', p + 46, p + 46 + nlen);
    const start = lho + 30 + buf.readUInt16LE(lho + 26) + buf.readUInt16LE(lho + 28);
    const raw = buf.subarray(start, start + csize);
    if (method === 0) out.set(name, Buffer.from(raw)); else if (method === 8) out.set(name, inflateRawSync(raw));
    p += 46 + nlen + xlen + clen;
  }
  return out;
}
const unesc = (s: string) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
const colIndex = (ref: string) => { let n = 0; for (const ch of ref.replace(/\d+/g, '')) n = n * 26 + ch.charCodeAt(0) - 64; return n - 1; };

/** Строки листа → массив строк (индекс = номер колонки), значения — строка или число. */
export function readSheet(files: Map<string, Buffer>, sheetName: RegExp): (string | number | undefined)[][] {
  const shared: string[] = [];
  const ss = files.get('xl/sharedStrings.xml')?.toString('utf8') ?? '';
  for (const m of ss.matchAll(/<si>([\s\S]*?)<\/si>/g)) shared.push(unesc([...m[1].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map(x => x[1]).join('')));
  const wb = files.get('xl/workbook.xml')?.toString('utf8') ?? '';
  const rels = files.get('xl/_rels/workbook.xml.rels')?.toString('utf8') ?? '';
  let target: string | null = null;
  for (const m of wb.matchAll(/<sheet\b[^>]*>/g)) {
    const name = unesc(/name="([^"]*)"/.exec(m[0])?.[1] ?? ''), rid = /r:id="([^"]*)"/.exec(m[0])?.[1];
    if (!sheetName.test(name) || !rid) continue;
    for (const r of rels.matchAll(/<Relationship\b[^>]*>/g)) {
      if (new RegExp(`Id="${rid}"`).test(r[0])) { const t = /Target="([^"]*)"/.exec(r[0])?.[1]; if (t) target = t.startsWith('/') ? t.slice(1) : `xl/${t}`; }
    }
    break;
  }
  const xml = target && files.get(target)?.toString('utf8');
  if (!xml) throw new Error('лист не найден');
  const rows: (string | number | undefined)[][] = [];
  for (const rm of xml.matchAll(/<row\b[^>]*>([\s\S]*?)<\/row>/g)) {
    const row: (string | number | undefined)[] = [];
    for (const cm of rm[1].matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
      const ref = /r="([A-Z]+\d+)"/.exec(cm[1])?.[1], type = /t="([^"]*)"/.exec(cm[1])?.[1];
      if (!ref || cm[2] == null) continue;
      const v = /<v>([\s\S]*?)<\/v>/.exec(cm[2])?.[1], is = /<is>[\s\S]*?<t[^>]*>([\s\S]*?)<\/t>/.exec(cm[2])?.[1];
      let val: string | number | undefined;
      if (type === 's' && v != null) val = shared[Number(v)];
      else if (type === 'inlineStr' && is != null) val = unesc(is);
      else if (type === 'str' && v != null) val = unesc(v);
      else if (v != null && v !== '') val = Number(v);
      row[colIndex(ref)] = val;
    }
    rows.push(row);
  }
  return rows;
}

/** Из листа «Monthly Prices»: колонка Coconut oil и даты вида 1960M01. */
export function parseCno(rows: (string | number | undefined)[][]): { points: CnoPoint[]; description: string } {
  let col = -1, description = 'Coconut oil';
  for (const row of rows.slice(0, 12)) {
    const i = row.findIndex(c => typeof c === 'string' && /^coconut\s*oil/i.test(c.trim()));
    if (i >= 0) { col = i; description = String(row[i]).trim(); break; }
  }
  if (col < 0) throw new Error('колонка Coconut oil не найдена');
  const points: CnoPoint[] = [];
  for (const row of rows) {
    const d = /^(\d{4})M(\d{2})$/.exec(String(row[0] ?? '').trim());
    const v = row[col];
    if (d && typeof v === 'number' && Number.isFinite(v) && v > 0) points.push({ m: `${d[1]}-${d[2]}`, v });
  }
  if (points.length < 24) throw new Error('слишком мало данных CNO');
  return { points, description };
}

export function buildCno(points: CnoPoint[], description: string): Cno {
  const latest = points[points.length - 1];
  const at = (m: string) => points.find(p => p.m === m)?.v;
  const shift = (m: string, k: number) => { const [y, mo] = m.split('-').map(Number); const t = y * 12 + (mo - 1) + k; return `${Math.floor(t / 12)}-${String((t % 12) + 1).padStart(2, '0')}`; };
  const pct = (prev?: number) => (prev ? ((latest.v - prev) / prev) * 100 : null);
  return { points, latest, momPct: pct(at(shift(latest.m, -1))), yoyPct: pct(at(shift(latest.m, -12))), description };
}

async function resolveUrl(): Promise<string> {
  if (process.env.CNO_XLSX_URL) return process.env.CNO_XLSX_URL;
  try {
    const html = await (await fetch(CNO_PAGE, { signal: AbortSignal.timeout(15000) })).text();
    const m = /href="([^"]*CMO-Historical-Data-Monthly\.xlsx[^"]*)"/i.exec(html);
    if (m) return new URL(m[1].replace(/&amp;/g, '&'), CNO_PAGE).toString();
  } catch { /* берём адрес по умолчанию */ }
  return DEFAULT_XLSX;
}

async function load(): Promise<Cno> {
  const res = await fetch(await resolveUrl(), { signal: AbortSignal.timeout(30000), cache: 'no-store' });
  if (!res.ok) throw new Error(`World Bank: HTTP ${res.status}`);
  const files = unzip(Buffer.from(await res.arrayBuffer()));
  const { points, description } = parseCno(readSheet(files, /monthly\s*prices/i));
  return buildCno(points, description);
}

const cached = unstable_cache(load, ['cno-worldbank-v1'], { revalidate: 86400, tags: ['cno'] });
export async function getCno(): Promise<Cno | null> {
  try { return await cached(); } catch (e) { rethrowIfNextInternal(e); console.error('getCno:', e); return null; }
}
