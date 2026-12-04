// /info/<slug> — посадочные страницы под поисковые запросы: цена пальмового масла, FCPO, экспорт Малайзии, спред POGO.
// Текст статичный (lib/seo-pages.ts), числа и график живые. Только русский язык.
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import PriceChart from '@/components/PriceChart';
import Sparkline from '@/components/Sparkline';
import MpobCard from '@/components/MpobCard';
import Change from '@/components/Change';
import JsonLd from '@/components/JsonLd';
import SubscribeForm from '@/components/SubscribeForm';
import { getQuotes } from '@/lib/quotes';
import { getPriceHistory } from '@/lib/price-history';
import { getHistory } from '@/lib/snapshots';
import { getMpobLatest } from '@/lib/market-cards';
import { upcomingEvents } from '@/lib/market-calendar';
import { SEO_PAGES, seoPage } from '@/lib/seo-pages';
import { EXTRA } from '@/lib/dict-extra';
import { INTL } from '@/lib/i18n';
import { fmtPrice, fmtLongDate, fmtTimeUtc } from '@/lib/format';
import { SITE_NAME, SITE_URL, openGraphFor } from '@/lib/site';

export const revalidate = 600;
export function generateStaticParams() { return SEO_PAGES.map(p => ({ slug: p.slug })); }

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = seoPage(params.slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.description,
    openGraph: openGraphFor('ru', `${p.title} — ${SITE_NAME}`, p.description),
    alternates: { canonical: `${SITE_URL}/info/${p.slug}` },
  };
}

export default async function InfoPage({ params }: { params: { slug: string } }) {
  const page = seoPage(params.slug);
  if (!page) notFound();
  const lang = 'ru' as const;
  const x = EXTRA[lang];
  const [quotes, hist, pogoHist, mpob] = await Promise.all([
    getQuotes(),
    page.kind === 'fcpo' ? getPriceHistory('fcpo') : Promise.resolve([]),
    page.kind === 'pogo' ? getHistory('pogo') : Promise.resolve([]),
    page.kind === 'mpob' ? getMpobLatest() : Promise.resolve(null),
  ]);
  const q = quotes.quotes.find(z => z.id === 'fcpo');
  const pogo = quotes.spreads.find(s => s.id === 'pogo');
  const today = quotes.fetchedAt.slice(0, 10);
  const points = [...hist];
  if (q?.price != null && (!points.length || points[points.length - 1].d < today)) points.push({ d: today, c: q.price });
  const nextMpob = upcomingEvents(new Date(), 45).find(e => e.kind === 'mpob')?.date ?? null;

  const jsonLd = [
    {
      '@context': 'https://schema.org', '@type': 'WebPage', name: page.title, description: page.description,
      url: `${SITE_URL}/info/${page.slug}`, inLanguage: 'ru', dateModified: quotes.fetchedAt,
      isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: SITE_URL },
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: page.faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Обзор', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: page.h1, item: `${SITE_URL}/info/${page.slug}` },
      ],
    },
  ];

  return (
    <>
      <SiteHeader active="market" />
      <main className="mx-auto max-w-page w-full px-4 sm:px-6 py-8">
        <JsonLd data={jsonLd} />
        <p className="text-sm mb-3"><a href="/market#prices" className="text-ink-2 hover:text-gold">← Все котировки</a></p>
        <h1 className="font-cond text-3xl font-semibold tracking-tight">{page.h1}</h1>
        <p className="mt-3 text-lg leading-relaxed max-w-[75ch]">{page.lead}</p>
        <p className="mt-2 text-sm text-ink-3">
          Обновлено: <time dateTime={quotes.fetchedAt}>{fmtTimeUtc(quotes.fetchedAt, lang)} UTC</time>
        </p>

        {page.kind === 'fcpo' && (
          <section className="mt-6" aria-label="Котировка FCPO">
            {q?.price != null ? (
              <div className="flex flex-wrap items-baseline gap-x-6 gap-y-1 mb-4">
                <p><span className="font-cond text-4xl font-semibold num">{fmtPrice(q.price, lang)}</span> <span className="text-ink-2">MYR/т</span></p>
                <Change value={q.changePct} lang={lang} />
                {q.usdT != null && <p className="text-ink-2 text-sm">≈ ${fmtPrice(q.usdT, lang)} за тонну</p>}
              </div>
            ) : <p className="text-ink-2 mb-4">Котировка временно недоступна.</p>}
            <PriceChart points={points} unit="MYR/т" locale={INTL[lang]} labels={{ ...x.chart }} height={340} />
            <p className="text-xs text-ink-3 mt-3 max-w-[80ch]">{x.chart.source}</p>
          </section>
        )}

        {page.kind === 'pogo' && (
          <section className="mt-6" aria-label="Спред POGO">
            {pogo?.value != null ? (
              <div className="flex flex-wrap items-baseline gap-x-6 gap-y-1 mb-4">
                <p><span className="font-cond text-4xl font-semibold num">{fmtPrice(pogo.value, lang)}</span> <span className="text-ink-2">$/т</span></p>
                {pogo.explain && <p className="text-ink-2 text-sm max-w-[60ch]">{pogo.explain}</p>}
              </div>
            ) : <p className="text-ink-2 mb-4">Значение спреда временно недоступно.</p>}
            {pogo?.proxy && <p className="text-xs text-ink-3 mb-3">Сейчас вместо газойля в расчёте используется дизельное топливо ULSD.</p>}
            <Sparkline points={pogoHist} label="POGO" />
          </section>
        )}

        {page.kind === 'mpob' && (
          <div className="mt-2">
            {mpob ? <MpobCard data={mpob} lang={lang} nextDate={nextMpob} />
              : <p className="mt-6 text-ink-2">Данные MPOB загружаются. Следующий отчёт ожидается {nextMpob ? fmtLongDate(nextMpob, lang) : 'в середине месяца'}.</p>}
          </div>
        )}

        <div className="mt-8 grid gap-6 max-w-[75ch]">
          {page.sections.map(s => (
            <section key={s.h}>
              <h2 className="font-cond text-2xl font-semibold tracking-tight mb-2">{s.h}</h2>
              {s.p.map((t, i) => <p key={i} className="leading-relaxed mt-2">{t}</p>)}
            </section>
          ))}
        </div>

        <section className="mt-10 max-w-[75ch]" aria-labelledby="faq-title">
          <h2 id="faq-title" className="font-cond text-2xl font-semibold tracking-tight mb-3">Частые вопросы</h2>
          <dl className="grid gap-4">
            {page.faq.map(f => (
              <div key={f.q}>
                <dt className="font-medium">{f.q}</dt>
                <dd className="text-ink-2 mt-1 leading-relaxed">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <h2 className="font-cond text-xl font-semibold mt-10 mb-3">Читайте также</h2>
        <ul className="flex flex-wrap gap-2 text-sm">
          {page.related.map(slug => {
            const r = seoPage(slug);
            return r ? <li key={slug}><a href={`/info/${slug}`} className="inline-block rounded border border-rule bg-panel px-3 py-1.5 hover:border-gold">{r.h1}</a></li> : null;
          })}
          <li><a href="/market" className="inline-block rounded border border-rule bg-panel px-3 py-1.5 hover:border-gold">Все цены и графики</a></li>
        </ul>

        <div className="mt-10"><SubscribeForm lang={lang} source={`info:${page.slug}`} /></div>
      </main>
      <SiteFooter updatedAt={quotes.fetchedAt} />
    </>
  );
}
