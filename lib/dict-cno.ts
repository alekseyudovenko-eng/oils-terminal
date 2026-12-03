// lib/dict-cno.ts — тексты карточки «Кокосовое масло (CNO)» в разделе «Цены».
import type { Locale } from './i18n';

export type CnoText = { title: string; unit: string; mom: string; yoy: string; peak: string; low: string; note: string; source: string; chart: string };

export const CNO: Record<Locale, CnoText> = {
  ru: { title: 'Кокосовое масло (CNO)', unit: 'USD/т, CFR Северо-Западная Европа', mom: 'к прошлому месяцу', yoy: 'к году назад', peak: 'максимум за 3 года', low: 'минимум за 3 года', note: 'Дневных открытых котировок CNO нет: показана месячная средняя цена, данные выходят раз в месяц с запозданием.', source: 'Источник', chart: 'Динамика за 3 года' },
  en: { title: 'Coconut oil (CNO)', unit: 'USD/t, CFR North-West Europe', mom: 'vs previous month', yoy: 'vs a year ago', peak: '3-year high', low: '3-year low', note: 'There are no open daily CNO quotes: this is the monthly average price, published monthly with a lag.', source: 'Source', chart: '3-year trend' },
  uz: { title: 'Kokos yogʻi (CNO)', unit: 'USD/t, CFR Shimoli-gʻarbiy Yevropa', mom: 'oʻtgan oyga nisbatan', yoy: 'bir yil oldinga nisbatan', peak: '3 yillik maksimum', low: '3 yillik minimum', note: 'CNO uchun ochiq kunlik kotirovkalar yoʻq: oylik oʻrtacha narx koʻrsatilgan, maʼlumot oyiga bir marta kechikish bilan chiqadi.', source: 'Manba', chart: '3 yillik dinamika' },
  kk: { title: 'Кокос майы (CNO)', unit: 'USD/т, CFR Солтүстік-Батыс Еуропа', mom: 'өткен айға қатысты', yoy: 'бір жыл бұрынғыға қатысты', peak: '3 жылдық максимум', low: '3 жылдық минимум', note: 'CNO бойынша ашық күнделікті бағалар жоқ: айлық орташа баға көрсетілген, деректер айына бір рет кешігумен шығады.', source: 'Дереккөз', chart: '3 жылдық серпін' },
  ms: { title: 'Minyak kelapa (CNO)', unit: 'USD/tan, CFR Eropah Barat Laut', mom: 'berbanding bulan lalu', yoy: 'berbanding setahun lalu', peak: 'tertinggi 3 tahun', low: 'terendah 3 tahun', note: 'Tiada sebut harga harian terbuka untuk CNO: harga purata bulanan dipaparkan, data diterbitkan sebulan sekali dengan kelewatan.', source: 'Sumber', chart: 'Aliran 3 tahun' },
};
