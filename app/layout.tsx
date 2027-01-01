import './globals.css';
import type { Metadata } from 'next';
import { Fira_Sans, Fira_Sans_Condensed } from 'next/font/google';
import { getDict, getLocale } from '@/lib/i18n-server';
import { SITE_NAME, SITE_URL, openGraphFor } from '@/lib/site';
import Counters from '@/components/Counters';

const sans = Fira_Sans({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
});

const cond = Fira_Sans_Condensed({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600'],
  variable: '--font-cond',
  display: 'swap',
});

/** Код подтверждения: принимает и сам код, и целый meta-тег, скопированный из Search Console / Bing. */
function verificationCode(raw: string | undefined): string | undefined {
  const v = raw?.trim();
  if (!v) return undefined;
  const m = v.match(/content\s*=\s*["']([^"']+)["']/i);
  return m ? m[1] : v;
}

export function generateMetadata(): Metadata {
  const { lang, t } = getDict();
  // Коды подтверждения для Google Search Console и Bing Webmaster задаются в Vercel (необязательно).
  const google = verificationCode(process.env.GOOGLE_SITE_VERIFICATION);
  const bing = verificationCode(process.env.BING_SITE_VERIFICATION);
  const yandex = verificationCode(process.env.YANDEX_VERIFICATION);
  const homeTitle = `${t.meta.title} — ${SITE_NAME}`;
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: homeTitle, template: `%s — ${SITE_NAME}` },
    description: t.meta.description,
    openGraph: openGraphFor(lang, homeTitle, t.meta.description),
    twitter: { card: 'summary_large_image' },
    verification: {
      ...(google ? { google } : {}),
      ...(yandex ? { yandex } : {}),
      ...(bing ? { other: { 'msvalidate.01': bing } } : {}),
    },
  };
}

/** Структурированные данные: сайт и издатель (без каких-либо рыночных данных). */
const SITE_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', name: SITE_NAME, url: SITE_URL, inLanguage: ['ru', 'en', 'uz', 'kk', 'ms'] },
    { '@type': 'Organization', name: 'Oils Terminal · IMA', url: SITE_URL },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={getLocale()} className={`${sans.variable} ${cond.variable}`}>
      <body className="font-sans min-h-screen flex flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SITE_LD) }} />
        {children}<Counters />
      </body>
    </html>
  );
}
