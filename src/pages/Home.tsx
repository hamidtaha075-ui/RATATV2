import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useApp } from '../context/AppContext';
import { fetchStations } from '../services/radioBrowser';
import { fetchChannelsByCategory } from '../services/channels';
import ChannelList from '../components/station/ChannelList';

const categories = [
  { key: 'news', to: '/live', color: '#455a64', label: 'News' },
  { key: 'movies', to: '/movies', color: '#ad1457', label: 'Movies' },
  { key: 'series', to: '/series', color: '#5d4037', label: 'Series' },
  { key: 'live', to: '/live', color: '#00838f', label: 'Live TV' },
];

export default function Home() {
  const { t } = useTranslation();
  const app = useApp();
  const [channels, setChannels] = useState<any[]>([]);
  const [movies, setMovies] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [ch, mv] = await Promise.all([fetchStations(), fetchChannelsByCategory('movie', ['us'])]);
        if (cancelled) return;
        setChannels(ch);
        setMovies(mv);
        app.setQueue(ch);
      } catch {}
      finally { if (!cancelled) setLoading(false); }
    })();
    return () => { cancelled = true; };
  }, []);

  return (
    <div className="tv-home">
      <section className="hero-banner">
        <div className="hero-content">
          <h1 className="hero-title">{t('app')}</h1>
          <p className="hero-tagline">{t('tagline')}</p>
          <div className="hero-actions">
            <button className="hero-btn primary" onClick={() => channels[0] && app.playChannel(channels[0])}>▶ {t('player.play')}</button>
            <Link to="/live" className="hero-btn secondary">{t('nav.live')} →</Link>
          </div>
        </div>
      </section>

      <section className="content-row">
        <h2 className="row-title">{t('home.featured')}</h2>
        <div className="cat-grid">
          {categories.map((c) => (
            <Link key={c.key} to={c.to} className="cat-card" style={{ background: c.color }}>
              <span>{c.label}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="content-row">
        <div className="section-header">
          <h2 className="row-title">{t('home.popular')}</h2>
          <Link to="/live" className="see-all">{t('common.open')} →</Link>
        </div>
        <ChannelList channels={channels} loading={loading} />
      </section>

      {movies.length > 0 && (
        <section className="content-row">
          <div className="section-header">
            <h2 className="row-title">{t('nav.movies')}</h2>
            <Link to="/movies" className="see-all">{t('common.open')} →</Link>
          </div>
          <ChannelList channels={movies} loading={loading} />
        </section>
      )}

      {app.recent.length > 0 && (
        <section className="content-row">
          <h2 className="row-title">{t('home.recent')}</h2>
          <ChannelList channels={app.recent.map((r) => r.channel)} />
        </section>
      )}
    </div>
  );
}