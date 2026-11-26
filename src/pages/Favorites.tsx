import { useTranslation } from 'react-i18next';
import { useApp } from '../context/AppContext';
import ChannelList from '../components/station/ChannelList';

export default function Favorites() {
  const { t } = useTranslation();
  const app = useApp();
  return (
    <div className="page">
      <div className="section-header">
        <h1 className="row-title">{t('nav.favorites')}</h1>
        {app.favorites.length > 0 && <button className="back-link" onClick={app.clearFavorites}>{t('common.clear')}</button>}
      </div>
      <ChannelList channels={app.favorites} empty={t('search.noResults')} />
    </div>
  );
}