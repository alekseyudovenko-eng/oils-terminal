// lib/jsonld.ts — schema.org для главной и /market: организация, сайт и набор данных о ценах.
import { SITE_NAME, SITE_URL } from './site';

const ORG = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#org`,
  name: 'International Marketing Agency (IMA)',
  url: SITE_URL,
  sameAs: ['https://t.me/oilpalm', 'https://www.youtube.com/@IntMA'],
};

export function homeJsonLd(dateModified: string) {
  return [
    { '@context': 'https://schema.org', ...ORG },
    { '@context': 'https://schema.org', '@type': 'WebSite', name: SITE_NAME, url: SITE_URL, inLanguage: ['ru', 'en', 'uz', 'kk', 'ms'], publisher: { '@id': ORG['@id'] } },
    datasetJsonLd(dateModified, `${SITE_URL}/`),
  ];
}

export function marketJsonLd(dateModified: string) {
  return [datasetJsonLd(dateModified, `${SITE_URL}/market`)];
}

function datasetJsonLd(dateModified: string, url: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: 'Цены на растительные масла и спреды: пальмовое, соевое, рапсовое, подсолнечное масло',
    description: 'Отложенные котировки фьючерсов на пальмовое масло (FCPO), соевое, рапсовое масло, нефть и курсы валют, спред POGO, балансы USDA PSD и данные MPOB по Малайзии.',
    url,
    inLanguage: 'ru',
    creator: { '@id': ORG['@id'] },
    publisher: { '@id': ORG['@id'] },
    dateModified,
    keywords: ['пальмовое масло', 'FCPO', 'POGO', 'растительные масла', 'MPOB', 'USDA PSD'],
    variableMeasured: ['Цена FCPO, MYR/т', 'Цена соевого масла', 'Цена рапсового масла', 'Спред POGO, USD/т', 'Запасы, производство и экспорт Малайзии'],
  };
}
