export interface Channel {
  id: string;
  name: string;
  country: string;
  countryCode: string;
  language: string;
  category: string;
  logo: string;
  url: string;
  stable: boolean;
  source: string;
}

export interface CountryInfo {
  name: string;
  code: string;
  count: number;
}

export interface FavoriteItem {
  channel: Channel;
  addedAt: number;
}

export interface RecentItem {
  channel: Channel;
  playedAt: number;
}

export interface Settings {
  uiLanguage: 'ar' | 'en' | 'fr';
  defaultVolume: number;
  autoplay: boolean;
  sleepTimerMinutes: number | null;
}