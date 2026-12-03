'use client';
// Блок новостей: фильтр по оценке (Bullish / Bearish / нейтрально) и прокрутка списка.
// Список приходит с сервера, фильтр скрывает записи через атрибут data-filter и CSS.
import { useState, type ReactNode } from 'react';
import type { SentimentText } from '@/lib/dict-sentiment';

type F = 'all' | 'bullish' | 'bearish' | 'neutral';

export default function NewsPanel({ t, children }: { t: SentimentText; children: ReactNode }) {
  const [f, setF] = useState<F>('all');
  const opts: F[] = ['all', 'bullish', 'bearish', 'neutral'];
  return (
    <div className="flex flex-col lg:flex-1 lg:min-h-0">
      <div role="radiogroup" aria-label={t.filter} title={t.hint} className="inline-flex flex-wrap w-fit rounded-sm border border-rule bg-panel p-0.5 text-xs mb-2">
        {opts.map(o => (
          <button key={o} type="button" role="radio" aria-checked={f === o} onClick={() => setF(o)}
            className={`px-2.5 py-1 rounded-[2px] transition-colors ${f === o ? 'bg-ink text-paper' : 'text-ink-2 hover:text-ink'}`}>
            {t[o]}
          </button>
        ))}
      </div>
      <div className="news-scroll relative lg:flex-1 lg:min-h-[18rem]">
        <div data-filter={f} className="news-scroll-inner max-h-[32rem] lg:max-h-none lg:absolute lg:inset-0 overflow-y-auto overscroll-contain pr-2">
          {children}
        </div>
      </div>
    </div>
  );
}
