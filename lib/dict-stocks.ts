// lib/dict-stocks.ts — тексты блока «Запасы пальмового масла» на странице «Рынок».
import type { Locale } from './i18n';

export type StocksText = {
  anchor: string; title: string; note: string; unit: string; forecast: string; estimate: string;
  stocks: string; change: string; ratio: string; ratioHint: string; year: string; chartAria: string;
  source: string; updated: string; empty: string; world: string; shareOfWorld: string; compare: string; vsPrev: string;
  curTitle: string; curNote: string; noData: string; endOf: string; mom: string; src: string; seasonTitle: string;
};

export const STOCKS: Record<Locale, StocksText> = {
  ru: {
    curTitle: 'Текущие остатки (конец месяца)', curNote: 'Последние опубликованные остатки на конец месяца: Малайзия — по релизу MPOB, Индонезия — по данным GAPKI. Для Индии и Китая регулярных открытых данных пока нет.', noData: 'Нет открытого регулярного источника', endOf: 'Конец месяца', mom: 'к пред. месяцу', src: 'Источник', seasonTitle: 'Остатки на конец сезона (USDA)',
    anchor: 'Запасы', title: 'Запасы пальмового масла', unit: 'тыс. т', forecast: 'прогноз', estimate: 'оценка',
    note: 'Конечные запасы (ending stocks) на конец маркетингового года (октябрь–сентябрь) по ключевым рынкам. Выберите страну, чтобы увидеть динамику по годам.',
    stocks: 'Запасы', change: 'К прошлому году', ratio: 'Запасы / потребление', ratioHint: 'Запасы в % от внутреннего потребления плюс экспорт. Чем ниже, тем рынок «теснее».',
    year: 'Маркетинговый год', chartAria: 'Конечные запасы пальмового масла по годам', source: 'Источник: USDA FAS PSD (открытые данные)', updated: 'Обновлено',
    empty: 'Данные по запасам пока не загружены. Они подтягиваются из USDA раз в месяц автоматически.', world: 'Мир', shareOfWorld: 'Доля в мировых запасах', compare: 'Сравнение рынков, последний год', vsPrev: 'к пред. году',
  },
  en: {
    curTitle: 'Current stocks (month-end)', curNote: 'Latest published month-end stocks: Malaysia from the MPOB release, Indonesia from GAPKI data. No regular public data yet for India and China.', noData: 'No regular public source yet', endOf: 'End of month', mom: 'vs prev. month', src: 'Source', seasonTitle: 'Marketing-year ending stocks (USDA)',
    anchor: 'Stocks', title: 'Palm oil stocks', unit: 'kt', forecast: 'forecast', estimate: 'estimate',
    note: 'Ending stocks at the close of the marketing year (October–September) in key markets. Pick a country to see the year-by-year trend.',
    stocks: 'Stocks', change: 'vs previous year', ratio: 'Stocks-to-use', ratioHint: 'Ending stocks as % of domestic consumption plus exports. Lower means a tighter market.',
    year: 'Marketing year', chartAria: 'Palm oil ending stocks by year', source: 'Source: USDA FAS PSD (public data)', updated: 'Updated',
    empty: 'Stock data has not been loaded yet. It is refreshed from USDA automatically once a month.', world: 'World', shareOfWorld: 'Share of world stocks', compare: 'Market comparison, latest year', vsPrev: 'vs prev. year',
  },
  uz: {
    curTitle: 'Joriy zaxiralar (oy oxiri)', curNote: 'Oxirgi eʼlon qilingan oy oxiridagi zaxiralar: Malayziya — MPOB relizi, Indoneziya — GAPKI maʼlumotlari. Hindiston va Xitoy uchun muntazam ochiq maʼlumot hozircha yoʻq.', noData: 'Muntazam ochiq manba yoʻq', endOf: 'Oy oxiri', mom: 'oʻtgan oyga', src: 'Manba', seasonTitle: 'Marketing yili oxiridagi zaxiralar (USDA)',
    anchor: 'Zaxiralar', title: 'Palma moyi zaxiralari', unit: 'ming t', forecast: 'prognoz', estimate: 'baho',
    note: 'Asosiy bozorlarda marketing yili (oktyabr–sentyabr) oxiridagi zaxiralar. Yillar boʻyicha dinamikani koʻrish uchun mamlakatni tanlang.',
    stocks: 'Zaxira', change: 'Oʻtgan yilga nisbatan', ratio: 'Zaxira / iste’mol', ratioHint: 'Zaxira ichki iste’mol va eksport yigʻindisiga nisbatan foizda. Past boʻlsa, bozor tarang.',
    year: 'Marketing yili', chartAria: 'Palma moyi zaxiralari yillar boʻyicha', source: 'Manba: USDA FAS PSD (ochiq maʼlumotlar)', updated: 'Yangilangan',
    empty: 'Zaxira maʼlumotlari hali yuklanmagan. Ular USDA dan oyiga bir marta avtomatik yangilanadi.', world: 'Dunyo', shareOfWorld: 'Jahon zaxirasidagi ulushi', compare: 'Bozorlar taqqoslanishi, oxirgi yil', vsPrev: 'oʻtgan yilga',
  },
  kk: {
    curTitle: 'Ағымдағы қорлар (ай соңы)', curNote: 'Жарияланған соңғы ай соңындағы қорлар: Малайзия — MPOB релизі, Индонезия — GAPKI деректері. Үндістан мен Қытай үшін тұрақты ашық дерек әзірге жоқ.', noData: 'Тұрақты ашық дереккөз жоқ', endOf: 'Ай соңы', mom: 'өткен айға', src: 'Дереккөз', seasonTitle: 'Маркетингтік жыл соңындағы қорлар (USDA)',
    anchor: 'Қорлар', title: 'Пальма майының қорлары', unit: 'мың т', forecast: 'болжам', estimate: 'баға',
    note: 'Негізгі нарықтардағы маркетингтік жыл (қазан–қыркүйек) соңындағы қорлар. Жылдар бойынша динамиканы көру үшін елді таңдаңыз.',
    stocks: 'Қор', change: 'Былтырғымен салыстырғанда', ratio: 'Қор / тұтыну', ratioHint: 'Қор ішкі тұтыну мен экспорт қосындысының пайызымен. Төмен болса, нарық тар.',
    year: 'Маркетингтік жыл', chartAria: 'Пальма майының жылдар бойынша қорлары', source: 'Дереккөз: USDA FAS PSD (ашық деректер)', updated: 'Жаңартылды',
    empty: 'Қор деректері әлі жүктелмеген. Олар USDA-дан айына бір рет автоматты түрде жаңартылады.', world: 'Әлем', shareOfWorld: 'Әлемдік қордағы үлесі', compare: 'Нарықтарды салыстыру, соңғы жыл', vsPrev: 'өткен жылға',
  },
  ms: {
    curTitle: 'Stok semasa (akhir bulan)', curNote: 'Stok akhir bulan terkini yang diterbitkan: Malaysia daripada keluaran MPOB, Indonesia daripada data GAPKI. Belum ada data awam tetap untuk India dan China.', noData: 'Belum ada sumber awam tetap', endOf: 'Akhir bulan', mom: 'berbanding bulan lalu', src: 'Sumber', seasonTitle: 'Stok akhir tahun pemasaran (USDA)',
    anchor: 'Stok', title: 'Stok minyak sawit', unit: 'ribu t', forecast: 'ramalan', estimate: 'anggaran',
    note: 'Stok akhir pada penghujung tahun pemasaran (Oktober–September) di pasaran utama. Pilih negara untuk melihat trend tahunan.',
    stocks: 'Stok', change: 'Berbanding tahun lalu', ratio: 'Stok kepada guna', ratioHint: 'Stok akhir sebagai % penggunaan domestik campur eksport. Lebih rendah bermakna pasaran lebih ketat.',
    year: 'Tahun pemasaran', chartAria: 'Stok akhir minyak sawit mengikut tahun', source: 'Sumber: USDA FAS PSD (data awam)', updated: 'Dikemas kini',
    empty: 'Data stok belum dimuatkan. Ia dikemas kini daripada USDA secara automatik sebulan sekali.', world: 'Dunia', shareOfWorld: 'Bahagian stok dunia', compare: 'Perbandingan pasaran, tahun terkini', vsPrev: 'berbanding tahun lalu',
  },
};
