import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useApp } from '../context/AppContext';
import { fetchStationById } from '../services/radioBrowser';

export default function ChannelDetail() {
  const { id } = useParams();
  const { t } = useTranslation();
  const app = useApp();
  const [channel, setChannel] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let c = false;
    (async () => {
      try { const ch = await fetchStationById(id || ''); if (!c) setChannel(ch); }
      catch { if (!c) setChannel(null); }
      finally { if (!c) setLoading(false); }
    })();
    return () => { c = true; };
  }, [id]);

  if (loading) return <div className="loading">{t('common.loading')}</div>;
  if (!channel) return <div className="empty">{t('common.error')}</div>;

  return (
    <div className="detail-page">
      <Link to="/" className="back-link">← {t('common.back')}</Link>
      <div className="detail-header">
        <div className="detail-logo placeholder">📺</div>
        <div>
          <h1 className="detail-title">{channel.name}</h1>
          <p className="detail-meta">{channel.country} · {channel.language} · {channel.category}</p>
        </div>
      </div>
      <div className="detail-actions">
        <button className="primary" onClick={() => app.playChannel(channel)}>{t('player.play')}</button>
        <button onClick={() => app.toggleFavorite(channel)}>{app.isFavorite(channel.id) ? t('common.removeFavorite') : t('common.addFavorite')}</button>
      </div>
    </div>
  );
}