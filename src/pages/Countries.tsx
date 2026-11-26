import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { fetchCountries } from '../services/radioBrowser';

export default function Countries() {
  const { t } = useTranslation();
  const [countries, setCountries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState('');
  useEffect(() => {
    let c = false;
    (async () => {
      try { const d = await fetchCountries(); if (!c) setCountries(d); }
      catch { if (!c) setCountries([]); }
      finally { if (!c) setLoading(false); }
    })();
    return () => { c = true; };
  }, []);
  const filtered = countries.filter((x) => x.name.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="page">
      <h1 className="row-title">{t('countries.title')}</h1>
      <div className="search-bar"><input type="search" placeholder={t('countries.search')} value={q} onChange={(e) => setQ(e.target.value)} /></div>
      {loading ? <div className="loading">{t('common.loading')}</div> : (
        <div className="country-grid">
          {filtered.map((c) => (
            <Link key={c.code} to={`/countries/${c.code}`} className="country-card">
              <span className="flag">{String.fromCodePoint(...[...c.code.toUpperCase()].map((ch: string) => 127397 + ch.charCodeAt(0)))}</span>
              <span className="name">{c.name}</span>
              <span className="count">{c.count} {t('countries.stations')}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}