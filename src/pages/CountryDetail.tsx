import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useApp } from '../context/AppContext';
import { fetchByCountry, fetchCountries } from '../services/radioBrowser';
import ChannelList from '../components/station/ChannelList';

export default function CountryDetail() {
  const { code } = useParams();
  const { t } = useTranslation();
  const app = useApp();
  const [channels, setChannels] = useState<any[]>([]);
  const [name, setName] = useState(code || '');
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let c = false;
    (async () => {
      try {
        const countries = await fetchCountries();
        const found = countries.find((x: any) => x.code === (code || '').toUpperCase());
        if (found) setName(found.name);
        const data = await fetchByCountry((code || '').toUpperCase());
        if (!c) { setChannels(data); app.setQueue(data); }
      } catch { if (!c) setChannels([]); }
      finally { if (!c) setLoading(false); }
    })();
    return () => { c = true; };
  }, [code]);
  const flag = String.fromCodePoint(...[...(code || '').toUpperCase()].map((ch: string) => 127397 + ch.charCodeAt(0)));
  return (
    <div className="page">
      <Link to="/countries" className="back-link">← {t('common.back')}</Link>
      <h1 className="row-title">{flag} {name}</h1>
      <ChannelList channels={channels} loading={loading} empty={t('search.noResults')} />
    </div>
  );
}