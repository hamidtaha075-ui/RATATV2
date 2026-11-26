import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const genres = [
  { key: 'news', to: '/genres/news', color: '#455a64' },
  { key: 'movies', to: '/movies', color: '#ad1457' },
  { key: 'series', to: '/series', color: '#5d4037' },
  { key: 'live', to: '/live', color: '#00838f' },
];

export default function Genres() {
  const { t } = useTranslation();
  return (
    <div className="page">
      <h1 className="row-title">{t('nav.genres')}</h1>
      <div className="cat-grid">
        {genres.map((g) => (
          <Link key={g.key} to={g.to} className="cat-card" style={{ background: g.color }}>
            <span>{t(`categories.${g.key}`)}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}