// lib/dict-stocks.ts — тексты блока «Остатки пальмового масла» на странице «Рынок».
import type { Locale } from './i18n';

export type StocksText = {
  anchor: string; title: string; note: string; unit: string; ofUse: string; vsPrev: string; world: string; empty: string;
  asOf: string; season: string; forecast: string; high: string; low: string; normal: string; legend: string; avg: string; limits: string;
};

export const STOCKS: Record<Locale, StocksText> = {
  ru: {
    anchor: 'Остатки', title: 'Остатки пальмового масла',
    note: 'Текущие запасы по оценке USDA, тыс. т: Малайзия, Индонезия, Китай, Индия; остальные рынки добавим по мере появления данных.',
    unit: 'тыс. т', ofUse: 'к потреблению', vsPrev: 'к тому же дню год назад', world: 'Мир, всего', empty: 'Данные USDA ещё не загружены.',
    asOf: 'на', season: 'конец сезона', forecast: 'Прогноз на конец сезона', high: 'Высокие', low: 'Низкие', normal: 'В норме',
    legend: 'Цвет: запасы к потреблению относительно среднего за доступные годы USDA (порог ±15%).', avg: 'среднее',
    limits: 'У USDA нет помесячных остатков: свежая точка — запасы на начало текущего сезона (1 октября), прогноз на конец сезона показан отдельно. Более частые данные есть только в закрытых источниках.',
  },
  en: {
    anchor: 'Stocks', title: 'Palm oil stocks',
    note: 'Current stocks per USDA, thousand tonnes: Malaysia, Indonesia, China, India; more markets will be added as data becomes available.',
    unit: 'kt', ofUse: 'of use', vsPrev: 'vs same date a year ago', world: 'World total', empty: 'USDA data has not been loaded yet.',
    asOf: 'as of', season: 'end of season', forecast: 'End-of-season forecast', high: 'High', low: 'Low', normal: 'Normal',
    legend: 'Colour: stocks-to-use against the average of available USDA years (±15% threshold).', avg: 'avg',
    limits: 'USDA has no monthly stocks: the freshest point is stocks at the start of the current season (1 October); the end-of-season forecast is shown separately. More frequent data exists only in closed sources.',
  },
  uz: {
    anchor: 'Zaxiralar', title: 'Palma yogʻi zaxiralari',
    note: 'USDA bahosi boʻyicha joriy zaxiralar, ming t: Malayziya, Indoneziya, Xitoy, Hindiston; qolgan bozorlar maʼlumot paydo boʻlishi bilan qoʻshiladi.',
    unit: 'ming t', ofUse: 'isteʼmolga nisbatan', vsPrev: 'bir yil oldingi sanaga nisbatan', world: 'Dunyo, jami', empty: 'USDA maʼlumotlari hali yuklanmagan.',
    asOf: 'sana:', season: 'mavsum oxiri', forecast: 'Mavsum oxiri prognozi', high: 'Yuqori', low: 'Past', normal: 'Normal',
    legend: 'Rang: zaxira/isteʼmol nisbati USDA mavjud yillari oʻrtachasiga nisbatan (chegara ±15%).', avg: 'oʻrtacha',
    limits: 'USDA oylik zaxiralarni bermaydi: eng yangi nuqta — joriy mavsum boshidagi (1 oktyabr) zaxira; mavsum oxiri prognozi alohida koʻrsatilgan. Tezroq maʼlumotlar faqat yopiq manbalarda.',
  },
  kk: {
    anchor: 'Қорлар', title: 'Пальма майының қорлары',
    note: 'USDA бағасы бойынша ағымдағы қорлар, мың т: Малайзия, Индонезия, Қытай, Үндістан; қалған нарықтар деректер пайда болған сайын қосылады.',
    unit: 'мың т', ofUse: 'тұтынуға қатынасы', vsPrev: 'бір жыл бұрынғы күнге қатысты', world: 'Әлем, барлығы', empty: 'USDA деректері әлі жүктелмеген.',
    asOf: 'күні:', season: 'маусым соңы', forecast: 'Маусым соңына болжам', high: 'Жоғары', low: 'Төмен', normal: 'Қалыпты',
    legend: 'Түс: қор/тұтыну қатынасы USDA қолжетімді жылдарының орташасына қатысты (шек ±15%).', avg: 'орташа',
    limits: 'USDA-да айлық қорлар жоқ: ең жаңа нүкте — ағымдағы маусым басындағы (1 қазан) қор; маусым соңына болжам бөлек көрсетілген. Жиірек деректер тек жабық көздерде.',
  },
  ms: {
    anchor: 'Stok', title: 'Stok minyak sawit',
    note: 'Stok semasa menurut USDA, ribu tan: Malaysia, Indonesia, China, India; pasaran lain akan ditambah apabila data tersedia.',
    unit: 'ribu t', ofUse: 'daripada penggunaan', vsPrev: 'berbanding tarikh sama tahun lalu', world: 'Dunia, jumlah', empty: 'Data USDA belum dimuatkan.',
    asOf: 'pada', season: 'akhir musim', forecast: 'Ramalan akhir musim', high: 'Tinggi', low: 'Rendah', normal: 'Normal',
    legend: 'Warna: stok-kepada-penggunaan berbanding purata tahun USDA yang ada (ambang ±15%).', avg: 'purata',
    limits: 'USDA tiada stok bulanan: titik terkini ialah stok pada awal musim semasa (1 Oktober); ramalan akhir musim dipaparkan berasingan. Data lebih kerap hanya ada dalam sumber tertutup.',
  },
};
