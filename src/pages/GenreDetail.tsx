import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useApp } from '../context/AppContext';
import { fetchStations } from '../services/radioBrowser';
import ChannelList from '../components/station/ChannelList';

export default function GenreDetail() {
  const { tag } = useParams();
  const { t } = useTranslation();
  const app = useApp();
  const [channels, setChannels] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let c = false;
    (async () => {
      try {
        const all = await fetchStations();
        const filtered = all.filter((ch: any) => (ch.tags || []).includes(tag));
        const data = filtered.length ? filtered : all;
        if (!c) { setChannels(data); app.setQueue(data); }
      } catch { if (!c) setChannels([]); }
      finally { if (!c) setLoading(false); }
    })();
    return () => { c = true; };
  }, [tag]);
  return <div className="page"><Link to="/genres" className="back-link">← {t('common.back')}</Link><h1 className="row-title">{tag}</h1><ChannelList channels={channels} loading={loading} empty={t('search.noResults')} /></div>;
}