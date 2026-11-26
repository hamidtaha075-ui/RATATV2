import { fetchChannels, fetchCountryChannels, fetchChannelsByCategory } from './channels';
import type { TvChannel } from './channels';

export type Station = TvChannel;
export async function fetchStations() { return fetchChannels(); }
export async function fetchPopular(_l = 50) { return fetchChannels(); }
export async function fetchByLanguage(_x: string, _l = 50) { return fetchChannels(); }
export async function fetchByCountry(code: string, _l = 1000) { return fetchCountryChannels(code); }
export async function fetchStationById(id: string) { const all = await fetchChannels(); return all.find(c => c.id === id) || null; }
export async function fetchCountries() {
  const codes = ['US','GB','FR','DE','QA','AE','EG','SA','TN','MA','DZ','IQ','JO','LB','TR','RU','JP','KR','SG','IT','ES'];
  const names: Record<string,string> = { US:'United States', GB:'United Kingdom', FR:'France', DE:'Germany', QA:'Qatar', AE:'UAE', EG:'Egypt', SA:'Saudi Arabia', TN:'Tunisia', MA:'Morocco', DZ:'Algeria', IQ:'Iraq', JO:'Jordan', LB:'Lebanon', TR:'Turkey', RU:'Russia', JP:'Japan', KR:'South Korea', SG:'Singapore', IT:'Italy', ES:'Spain' };
  const out = [];
  for (const c of codes) {
    const chs = await fetchCountryChannels(c).catch(() => []);
    out.push({ name: names[c], code: c, count: chs.length });
  }
  return out;
}
export async function fetchLanguages() {
  return [{ name: 'Arabic', code: 'ar', count: 0 }, { name: 'English', code: 'en', count: 0 }, { name: 'French', code: 'fr', count: 0 }];
}
export { fetchChannelsByCategory };