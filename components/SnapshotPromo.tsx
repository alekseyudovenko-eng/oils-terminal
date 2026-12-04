// components/SnapshotPromo.tsx — блок «Подписаться на @oilpalm» с мини-превью IMA Daily Snapshot. Ставится под таблицами
// на / и /market. Ссылка с UTM (utm_medium=snapshot_promo, utm_campaign=<страница>), чтобы видеть, откуда пришли подписчики.
import type { Locale } from '@/lib/i18n';
import { tgUrl } from '@/lib/links';

const TEXT: Record<string, { title: string; text: string; btn: string; alt: string }> = {
  ru: { title: 'Такая картинка — каждое утро в Telegram', text: 'IMA Daily Snapshot: цена пальмового масла, нефть, ринггит и главные новости рынка. Бесплатно, в канале @oilpalm.', btn: 'Подписаться на @oilpalm', alt: 'Пример IMA Daily Snapshot' },
  en: { title: 'This snapshot lands in Telegram every morning', text: 'IMA Daily Snapshot: palm oil price, crude, ringgit and top market news. Free, in the @oilpalm channel.', btn: 'Subscribe to @oilpalm', alt: 'IMA Daily Snapshot example' },
  uz: { title: 'Bunday rasm har kuni ertalab Telegramda', text: 'IMA Daily Snapshot: palma moyi narxi, neft, ringgit va asosiy yangiliklar. Bepul, @oilpalm kanalida.', btn: '@oilpalm ga obuna boʻlish', alt: 'IMA Daily Snapshot namunasi' },
  kk: { title: 'Мұндай сурет — күн сайын таңертең Telegram-да', text: 'IMA Daily Snapshot: пальма майының бағасы, мұнай, ринггит және басты жаңалықтар. Тегін, @oilpalm арнасында.', btn: '@oilpalm арнасына жазылу', alt: 'IMA Daily Snapshot үлгісі' },
  ms: { title: 'Gambar ini tiba di Telegram setiap pagi', text: 'IMA Daily Snapshot: harga minyak sawit, minyak mentah, ringgit dan berita utama. Percuma, di saluran @oilpalm.', btn: 'Langgan @oilpalm', alt: 'Contoh IMA Daily Snapshot' },
};

export default function SnapshotPromo({ lang, page }: { lang: Locale; page: 'home' | 'market' }) {
  const c = TEXT[lang] ?? TEXT.en;
  const href = tgUrl('snapshot_promo', page);
  const day = new Date().toISOString().slice(0, 10); // версия в адресе — картинка обновляется раз в сутки
  return (
    <aside aria-label="Telegram" className="mt-8">
      <div className="rounded-lg border border-gold/50 bg-panel p-4 flex gap-4 items-center">
        <a href={href} target="_blank" rel="noopener" className="shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/api/snapshot?d=${day}`} alt={c.alt} width={96} height={120} loading="lazy" decoding="async"
            className="rounded-sm border border-rule w-24 h-auto" />
        </a>
        <div className="min-w-0">
          <p className="font-cond text-lg font-semibold leading-snug">{c.title}</p>
          <p className="text-sm text-ink-2 mt-1">{c.text}</p>
          <a href={href} target="_blank" rel="noopener"
            className="mt-3 inline-block whitespace-nowrap rounded-sm bg-gold px-4 py-2 text-sm font-medium text-white hover:opacity-90">
            {c.btn}
          </a>
        </div>
      </div>
    </aside>
  );
}
