import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useApp } from '../context/AppContext';
import { fetchChannelsByCategory } from '../services/radioBrowser';
import ChannelList from '../components/station/ChannelList';

export default function Series() {
  const { t } = useTranslation();
  const app = useApp();
  const [channels, setChannels] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let c = false;
    (async () => {
      try { const d = await fetchChannelsByCategory('series'); if (!c) { setChannels(d); app.setQueue(d); } }
      catch { if (!c) setChannels([]); }
      finally { if (!c) setLoading(false); }
    })();
    return () => { c = true; };
  }, []);
  return <div className="page"><h1 className="row-title">{t('nav.series')}</h1><ChannelList channels={channels} loading={loading} empty={t('search.noResults')} /></div>;
}