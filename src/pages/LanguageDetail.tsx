import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useApp } from '../context/AppContext';
import { fetchStations } from '../services/radioBrowser';
import ChannelList from '../components/station/ChannelList';

const map: Record<string, string> = { ar: 'Arabic', en: 'English', fr: 'French' };

export default function LanguageDetail() {
  const { code } = useParams();
  const { t } = useTranslation();
  const app = useApp();
  const [channels, setChannels] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let c = false;
    (async () => {
      try {
        const all = await fetchStations();
        const lang = map[code || 'en'] || 'English';
        const filtered = all.filter((ch: any) => ch.language === lang);
        if (!c) { setChannels(filtered.length ? filtered : all); app.setQueue(filtered.length ? filtered : all); }
      } catch { if (!c) setChannels([]); }
      finally { if (!c) setLoading(false); }
    })();
    return () => { c = true; };
  }, [code]);
  const title = code === 'ar' ? t('languages.arabic') : code === 'fr' ? t('languages.french') : t('languages.english');
  return <div className="page"><Link to="/languages" className="back-link">← {t('common.back')}</Link><h1 className="row-title">{title}</h1><ChannelList channels={channels} loading={loading} empty={t('search.noResults')} /></div>;
}