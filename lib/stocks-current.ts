// lib/stocks-current.ts — текущие остатки на конец месяца (таблица stocks_current, открытые релизы с источником).
import { unstable_cache } from 'next/cache';
import { getDb } from './db';
import { rethrowIfNextInternal } from './next-errors';

export type CurrentStock = { country: string; oil: string; month: string; stocks_t: number; source: string; source_url: string; released_on: string | null };

async function load(): Promise<CurrentStock[]> {
  const db = getDb();
  if (!db) return [];
  const { data, error } = await db.from('stocks_current').select('country,oil,month,stocks_t,source,source_url,released_on')
    .eq('oil', 'palm').order('month', { ascending: true }).limit(500);
  if (error) throw new Error(error.message);
  return (data || []).map(r => ({ ...r, stocks_t: Number(r.stocks_t) })) as CurrentStock[];
}
const cached = unstable_cache(load, ['stocks-current-v1'], { revalidate: 3600, tags: ['stocks-current'] });
export async function getCurrentStocks(): Promise<CurrentStock[]> {
  try { return await cached(); } catch (e) { rethrowIfNextInternal(e); console.error('getCurrentStocks:', e); return []; }
}
