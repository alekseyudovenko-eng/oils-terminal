// lib/dict-cno.ts — тексты строки «Кокосовое масло (CNO)» в таблице «Цены» (группа «Лауриновые масла»).
import type { Locale } from './i18n';

export type CnoText = { group: string; name: string; venue: string };

export const CNO: Record<Locale, CnoText> = {
  ru: { group: 'Лауриновые масла', name: 'Кокосовое масло (CNO)', venue: 'World Bank, CFR Северо-Западная Европа, месячная средняя' },
  en: { group: 'Lauric oils', name: 'Coconut oil (CNO)', venue: 'World Bank, CFR North-West Europe, monthly average' },
  uz: { group: 'Laurin yogʻlari', name: 'Kokos yogʻi (CNO)', venue: 'World Bank, CFR Shimoli-gʻarbiy Yevropa, oylik oʻrtacha' },
  kk: { group: 'Лаурин майлары', name: 'Кокос майы (CNO)', venue: 'World Bank, CFR Солтүстік-Батыс Еуропа, айлық орташа' },
  ms: { group: 'Minyak laurik', name: 'Minyak kelapa (CNO)', venue: 'World Bank, CFR Eropah Barat Laut, purata bulanan' },
};
