import { useTranslation } from 'react-i18next';
import { useApp } from '../context/AppContext';
import ChannelList from '../components/station/ChannelList';

export default function Recent() {
  const { t } = useTranslation();
  const app = useApp();
  return (
    <div className="page">
      <div className="section-header">
        <h1 className="row-title">{t('nav.recent')}</h1>
        {app.recent.length > 0 && <button className="back-link" onClick={app.clearRecent}>{t('common.clear')}</button>}
      </div>
      <ChannelList channels={app.recent.map((r) => r.channel)} empty={t('search.noResults')} />
    </div>
  );
}