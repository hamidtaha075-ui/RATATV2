import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useApp } from '../context/AppContext';
import { fetchStations } from '../services/radioBrowser';
import ChannelList from '../components/station/ChannelList';

export default function Search() {
  const { t } = useTranslation();
  const app = useApp();
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '';
  const [query, setQuery] = useState(q);
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => { setQuery(q); }, [q]);
  useEffect(() => {
    let c = false;
    (async () => {
      setLoading(true);
      try {
        const data = await fetchStations();
        const filtered = query.trim() ? data.filter((ch: any) => ch.name.toLowerCase().includes(query.toLowerCase()) || ch.country.toLowerCase().includes(query.toLowerCase())) : data;
        if (!c) { setResults(filtered); app.setQueue(filtered); }
      } catch { if (!c) setResults([]); }
      finally { if (!c) setLoading(false); }
    })();
    return () => { c = true; };
  }, [query]);

  const submit = (e: React.FormEvent) => { e.preventDefault(); setParams(query ? { q: query } : {}); };

  return (
    <div className="search-page">
      <h1 className="row-title">{t('nav.search')}</h1>
      <form onSubmit={submit} className="search-bar">
        <input type="search" placeholder={t('search.placeholder')} value={query} onChange={(e) => setQuery(e.target.value)} />
        <button type="submit">{t('nav.search')}</button>
      </form>
      <ChannelList channels={results} loading={loading} empty={t('search.noResults')} />
    </div>
  );
}