export interface TvChannel {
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

const ARABIC = new Set(['SA','AE','EG','IQ','JO','LB','SY','KW','QA','BH','OM','YE','PS','MA','DZ','TN','LY','SD','MR','SO','DJ','KM']);

export const STABLE: TvChannel[] = [
  { id: 'aj-en', name: 'Al Jazeera English', country: 'Qatar', countryCode: 'QA', language: 'English', category: 'News', logo: '', url: 'https://live-hls-web-aje.getaj.net/AJE/01.m3u8', stable: true, source: 'Official' },
  { id: 'aj-ar', name: 'Al Jazeera Arabic', country: 'Qatar', countryCode: 'QA', language: 'Arabic', category: 'News', logo: '', url: 'https://live-hls-web-aja.getaj.net/AJA/01.m3u8', stable: true, source: 'Official' },
  { id: 'dw-en', name: 'DW English', country: 'Germany', countryCode: 'DE', language: 'English', category: 'News', logo: '', url: 'https://dwamdstream102.akamaized.net/hls/live/2015525/dwstream102/index.m3u8', stable: true, source: 'Official' },
  { id: 'dw-ar', name: 'DW Arabic', country: 'Germany', countryCode: 'DE', language: 'Arabic', category: 'News', logo: '', url: 'https://dwamdstream103.akamaized.net/hls/live/2015526/dwstream103/index.m3u8', stable: true, source: 'Official' },
  { id: 'fr24-en', name: 'France 24 English', country: 'France', countryCode: 'FR', language: 'English', category: 'News', logo: '', url: 'https://static.france24.com/live/F24_EN_HI_HLS/live_web.m3u8', stable: true, source: 'Official' },
  { id: 'fr24-fr', name: 'France 24 French', country: 'France', countryCode: 'FR', language: 'French', category: 'News', logo: '', url: 'https://static.france24.com/live/F24_FR_HI_HLS/live_web.m3u8', stable: true, source: 'Official' },
  { id: 'fr24-ar', name: 'France 24 Arabic', country: 'France', countryCode: 'FR', language: 'Arabic', category: 'News', logo: '', url: 'https://static.france24.com/live/F24_AR_HI_HLS/live_web.m3u8', stable: true, source: 'Official' },
  { id: 'euronews-en', name: 'Euronews English', country: 'France', countryCode: 'FR', language: 'English', category: 'News', logo: '', url: 'https://rakuten-euronews-1-eu.rakuten.wurl.tv/playlist.m3u8', stable: true, source: 'Official' },
  { id: 'skynews-arabia', name: 'Sky News Arabia', country: 'UAE', countryCode: 'AE', language: 'Arabic', category: 'News', logo: '', url: 'https://stream.skynewsarabia.com/hls/sna.m3u8', stable: true, source: 'Official' },
  { id: 'nhk-world', name: 'NHK World', country: 'Japan', countryCode: 'JP', language: 'English', category: 'News', logo: '', url: 'https://nhkwlive-ojp.akamaized.net/hls/live/2003459/nhkwlive-ojp-en/index.m3u8', stable: true, source: 'Official' },
  { id: 'rt-en', name: 'RT English', country: 'Russia', countryCode: 'RU', language: 'English', category: 'News', logo: '', url: 'https://rt-glb.rttv.com/live/rtnews/playlist.m3u8', stable: true, source: 'Official' },
  { id: 'rt-ar', name: 'RT Arabic', country: 'Russia', countryCode: 'RU', language: 'Arabic', category: 'News', logo: '', url: 'https://rt-arab.rttv.com/live/rtarab/playlist.m3u8', stable: true, source: 'Official' },
  { id: 'bloomberg', name: 'Bloomberg TV', country: 'USA', countryCode: 'US', language: 'English', category: 'Business', logo: '', url: 'https://bloomberg.com/media-manifest/streams/us.m3u8', stable: true, source: 'Official' },
  { id: 'cna', name: 'CNA', country: 'Singapore', countryCode: 'SG', language: 'English', category: 'News', logo: '', url: 'https://d2e1asnsl7br7b.cloudfront.net/7782e205e72f43aeb4a48ec97f66ebbe/index.m3u8', stable: true, source: 'Official' },
  { id: 'trt-world', name: 'TRT World', country: 'Turkey', countryCode: 'TR', language: 'English', category: 'News', logo: '', url: 'https://tv-trtworld.live.trt.com.tr/master.m3u8', stable: true, source: 'Official' },
  { id: 'cloudflare-tv', name: 'Cloudflare TV', country: 'USA', countryCode: 'US', language: 'English', category: 'Technology', logo: '', url: 'https://cloudflare.tv/hls/live.m3u8', stable: true, source: 'Official' },
  { id: 'classic-arts', name: 'Classic Arts Showcase', country: 'USA', countryCode: 'US', language: 'English', category: 'Culture', logo: '', url: 'https://classicarts.akamaized.net/hls/live/1024257/CAS/master.m3u8', stable: true, source: 'Official' },
  { id: 'arirang', name: 'Arirang TV', country: 'South Korea', countryCode: 'KR', language: 'English', category: 'Culture', logo: '', url: 'https://amdlive-ch01-ctnd-com.akamaized.net/arirang_1ch/smil:arirang_1ch.smil/playlist.m3u8', stable: true, source: 'Official' },
];

export async function fetchChannels(): Promise<TvChannel[]> { return STABLE; }

export async function fetchCountryChannels(code: string): Promise<TvChannel[]> {
  const url = `https://raw.githubusercontent.com/iptv-org/iptv/master/streams/${code.toLowerCase()}.m3u`;
  try {
    const res = await fetch(url);
    if (!res.ok) return [];
    const text = await res.text();
    return parseM3U(text, code.toUpperCase());
  } catch { return []; }
}

export async function fetchChannelsByCategory(cat: string, countries: string[] = ['us','gb','fr','de']): Promise<TvChannel[]> {
  const out: TvChannel[] = [];
  for (const c of countries) {
    const chs = await fetchCountryChannels(c);
    for (const ch of chs) {
      if ((ch.category || '').toLowerCase().includes(cat.toLowerCase())) out.push(ch);
    }
  }
  const seen = new Set<string>();
  const deduped: TvChannel[] = [];
  for (const s of out) { if (seen.has(s.name)) continue; seen.add(s.name); deduped.push(s); }
  return deduped.slice(0, 100);
}

function parseM3U(text: string, code: string): TvChannel[] {
  const lines = text.split('\n');
  const out: TvChannel[] = [];
  let cur: any = null; let idx = 0;
  for (const raw of lines) {
    const line = raw.trim();
    if (line.startsWith('#EXTINF')) {
      const nm = line.match(/,(.+)$/);
      const logo = line.match(/tvg-logo="([^"]*)"/);
      const grp = line.match(/group-title="([^"]*)"/);
      cur = { name: nm ? nm[1].trim() : 'Unknown', logo: logo ? logo[1] : '', cat: grp ? grp[1] : 'General' };
    } else if (line && !line.startsWith('#') && cur) {
      out.push({ id: `iptv-${code}-${idx++}`, name: cur.name, country: code, countryCode: code, language: ARABIC.has(code) ? 'Arabic' : 'Unknown', category: cur.cat, logo: cur.logo, url: line, stable: false, source: 'Community' });
      cur = null;
    }
  }
  return out;
}