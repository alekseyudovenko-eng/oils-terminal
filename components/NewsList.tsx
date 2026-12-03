import { fmtDate, fmtAgo } from '@/lib/format';
import type { NewsItem } from '@/lib/news';
import { getDict } from '@/lib/i18n-server';
import { newsText, regionText } from '@/lib/news-i18n';
import { newsSlug } from '@/lib/news-slug';
import { localePath } from '@/lib/i18n';
import { SENTIMENT } from '@/lib/dict-sentiment';

const BADGE = {
  bullish: 'text-up border-[color-mix(in_srgb,var(--up)_40%,transparent)] bg-[color-mix(in_srgb,var(--up)_10%,transparent)]',
  bearish: 'text-down border-[color-mix(in_srgb,var(--down)_40%,transparent)] bg-[color-mix(in_srgb,var(--down)_10%,transparent)]',
  neutral: 'text-ink-2 border-rule bg-panel',
} as const;

export default function NewsList({ news, limit }: { news: NewsItem[]; limit?: number }) {
  const { lang, t } = getDict();
  const st = SENTIMENT[lang];
  const items = limit ? news.slice(0, limit) : news;
  if (items.length === 0) {
    return <p className="py-6 text-ink-2">{t.news.empty}</p>;
  }
  return (
    <ol className="divide-y divide-rule">
      {items.map(n => { const tx = newsText(n, lang); const region = regionText(n.region, lang); return (
        <li key={n.url} data-s={n.sentiment ?? 'none'} className="py-3 grid grid-cols-[4.5rem_1fr] sm:grid-cols-[6rem_1fr] gap-x-4">
          <div className="pt-0.5">
          <time dateTime={n.publishedAt} className="block text-xs text-ink-3" title={fmtDate(n.publishedAt, lang)}>
            {n.publishedAt.length <= 10 ? fmtDate(n.publishedAt, lang) : fmtAgo(n.publishedAt, lang)}
          </time>
          {n.sentiment && <span className={`mt-1.5 inline-block rounded border px-1.5 py-px text-[10px] font-medium ${BADGE[n.sentiment]}`}>{st[n.sentiment]}</span>}
          </div>
          <div className="min-w-0">
            <a href={localePath(lang, `/news/${newsSlug(n)}`)} className="text-ink hover:text-gold hover:underline underline-offset-2 leading-snug">
              {tx.title}
            </a>
            {tx.summary && <p className="mt-1 text-sm text-ink-2 max-w-[75ch]">{tx.summary}</p>}
            <p className="mt-1 text-xs text-ink-3">
              <a href={n.url} target="_blank" rel="noopener noreferrer" className="hover:text-gold underline decoration-rule underline-offset-2">{n.source}</a>
              {region && <span className="ml-2">{region}</span>}
              {n.topics.length > 0 && <span className="ml-2">{n.topics.map(tp => t.news.topics[tp]).join(', ')}</span>}
            </p>
          </div>
        </li>
      ); })}
    </ol>
  );
}
