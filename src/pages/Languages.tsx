import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Languages() {
  const { t } = useTranslation();
  const langs = [{ code: 'ar', key: 'arabic', color: '#2e7d32' }, { code: 'en', key: 'english', color: '#1565c0' }, { code: 'fr', key: 'french', color: '#6a1b9a' }];
  return (
    <div className="page">
      <h1 className="row-title">{t('languages.title')}</h1>
      <div className="cat-grid">
        {langs.map((l) => (
          <Link key={l.code} to={`/languages/${l.code}`} className="cat-card" style={{ background: l.color }}>
            <span>{t(`languages.${l.key}`)}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}