// lib/dict-stocks.ts — тексты блока «Остатки пальмового масла» на странице «Рынок».
import type { Locale } from './i18n';

export type StocksText = { anchor: string; title: string; note: string; unit: string; ofUse: string; vsPrev: string; world: string; empty: string };

export const STOCKS: Record<Locale, StocksText> = {
  ru: { anchor: 'Остатки', title: 'Остатки пальмового масла', note: 'Конечные запасы на конец маркетингового года по оценке USDA, тыс. т. Малайзия, Индонезия, Китай, Индия; остальные рынки добавим по мере появления данных.', unit: 'тыс. т', ofUse: 'к потреблению', vsPrev: 'к прошлому сезону', world: 'Мир, всего', empty: 'Данные USDA ещё не загружены.' },
  en: { anchor: 'Stocks', title: 'Palm oil stocks', note: 'Ending stocks at the end of the marketing year, USDA estimates, thousand tonnes. Malaysia, Indonesia, China, India; more markets will be added as data becomes available.', unit: 'kt', ofUse: 'of use', vsPrev: 'vs previous season', world: 'World total', empty: 'USDA data has not been loaded yet.' },
  uz: { anchor: 'Zaxiralar', title: 'Palma yogʻi zaxiralari', note: 'USDA bahosi boʻyicha marketing yili oxiridagi zaxiralar, ming t. Malayziya, Indoneziya, Xitoy, Hindiston; qolgan bozorlar maʼlumot paydo boʻlishi bilan qoʻshiladi.', unit: 'ming t', ofUse: 'isteʼmolga nisbatan', vsPrev: 'oʻtgan mavsumga nisbatan', world: 'Dunyo, jami', empty: 'USDA maʼlumotlari hali yuklanmagan.' },
  kk: { anchor: 'Қорлар', title: 'Пальма майының қорлары', note: 'USDA бағасы бойынша маркетингтік жыл соңындағы қорлар, мың т. Малайзия, Индонезия, Қытай, Үндістан; қалған нарықтар деректер пайда болған сайын қосылады.', unit: 'мың т', ofUse: 'тұтынуға қатынасы', vsPrev: 'өткен маусымға қатысты', world: 'Әлем, барлығы', empty: 'USDA деректері әлі жүктелмеген.' },
  ms: { anchor: 'Stok', title: 'Stok minyak sawit', note: 'Stok akhir pada penghujung tahun pemasaran, anggaran USDA, ribu tan. Malaysia, Indonesia, China, India; pasaran lain akan ditambah apabila data tersedia.', unit: 'ribu t', ofUse: 'daripada penggunaan', vsPrev: 'berbanding musim lalu', world: 'Dunia, jumlah', empty: 'Data USDA belum dimuatkan.' },
};
