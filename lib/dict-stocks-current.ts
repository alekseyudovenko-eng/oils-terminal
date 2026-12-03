// lib/dict-stocks-current.ts — тексты блока «Текущие остатки (конец месяца)» в Lab.
import type { Locale } from './i18n';

export type CurStocksText = { unit: string; curTitle: string; curNote: string; noData: string; endOf: string; mom: string; src: string; names: Record<string, string> };

export const CUR_STOCKS: Record<Locale, CurStocksText> = {
  ru: {
    unit: 'тыс. т', curTitle: 'Текущие остатки (конец месяца)', curNote: 'Последние опубликованные остатки на конец месяца: Малайзия — по релизу MPOB, Индонезия — по данным GAPKI. Для Индии и Китая регулярных открытых данных пока нет.', noData: 'Нет открытого регулярного источника', endOf: 'Конец месяца', mom: 'к пред. месяцу', src: 'Источник',
    names: {'MY': 'Малайзия', 'ID': 'Индонезия', 'IN': 'Индия', 'CN': 'Китай'},
  },
  en: {
    unit: 'kt', curTitle: 'Current stocks (month-end)', curNote: 'Latest published month-end stocks: Malaysia from the MPOB release, Indonesia from GAPKI data. No regular public data yet for India and China.', noData: 'No regular public source yet', endOf: 'End of month', mom: 'vs prev. month', src: 'Source',
    names: {'MY': 'Malaysia', 'ID': 'Indonesia', 'IN': 'India', 'CN': 'China'},
  },
  uz: {
    unit: 'ming t', curTitle: 'Joriy zaxiralar (oy oxiri)', curNote: 'Oxirgi eʼlon qilingan oy oxiridagi zaxiralar: Malayziya — MPOB relizi, Indoneziya — GAPKI maʼlumotlari. Hindiston va Xitoy uchun muntazam ochiq maʼlumot hozircha yoʻq.', noData: 'Muntazam ochiq manba yoʻq', endOf: 'Oy oxiri', mom: 'oʻtgan oyga', src: 'Manba',
    names: {'MY': 'Malaysia', 'ID': 'Indonesia', 'IN': 'India', 'CN': 'China'},
  },
  kk: {
    unit: 'мың т', curTitle: 'Ағымдағы қорлар (ай соңы)', curNote: 'Жарияланған соңғы ай соңындағы қорлар: Малайзия — MPOB релизі, Индонезия — GAPKI деректері. Үндістан мен Қытай үшін тұрақты ашық дерек әзірге жоқ.', noData: 'Тұрақты ашық дереккөз жоқ', endOf: 'Ай соңы', mom: 'өткен айға', src: 'Дереккөз',
    names: {'MY': 'Malaysia', 'ID': 'Indonesia', 'IN': 'India', 'CN': 'China'},
  },
  ms: {
    unit: 'ribu t', curTitle: 'Stok semasa (akhir bulan)', curNote: 'Stok akhir bulan terkini yang diterbitkan: Malaysia daripada keluaran MPOB, Indonesia daripada data GAPKI. Belum ada data awam tetap untuk India dan China.', noData: 'Belum ada sumber awam tetap', endOf: 'Akhir bulan', mom: 'berbanding bulan lalu', src: 'Sumber',
    names: {'MY': 'Malaysia', 'ID': 'Indonesia', 'IN': 'India', 'CN': 'China'},
  },
};
