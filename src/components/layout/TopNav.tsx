import { useFocusable } from '@noriginmedia/norigin-spatial-navigation';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useApp } from '../../context/AppContext';

const items = [
  { to: '/', key: 'home', icon: '🏠' },
  { to: '/live', key: 'live', icon: '📺' },
  { to: '/movies', key: 'movies', icon: '🎬' },
  { to: '/series', key: 'series', icon: '🎞️' },
  { to: '/countries', key: 'countries', icon: '🌍' },
  { to: '/search', key: 'search', icon: '🔍' },
  { to: '/settings', key: 'settings', icon: '⚙️' },
];

function NavItem({ to, icon, label }: { to: string; icon: string; label: string }) {
  const navigate = useNavigate();
  const { ref, focused } = useFocusable({ onEnterPress: () => navigate(to) });
  return (
    <div ref={ref} className={`topnav-item ${focused ? 'focused' : ''}`} tabIndex={0}>
      <span className="topnav-icon">{icon}</span>
      <span className="topnav-label">{label}</span>
    </div>
  );
}

export default function TopNav() {
  const { t } = useTranslation();
  const app = useApp();
  return (
    <nav className="topnav">
      <div className="topnav-logo">RATATV</div>
      <div className="topnav-items">
        {items.map((it) => (
          <NavItem key={it.to} to={it.to} icon={it.icon} label={t(`nav.${it.key}`)} />
        ))}
      </div>
      <div className="topnav-lang">
        <select value={app.settings.uiLanguage} onChange={(e) => app.updateSettings({ uiLanguage: e.target.value as any })} style={{ background: 'var(--bg-3)', color: 'var(--fg)', border: '1px solid var(--border)', padding: '0.4rem', borderRadius: '6px', fontSize: '1rem' }}>
          <option value="ar">العربية</option>
          <option value="en">English</option>
          <option value="fr">Français</option>
        </select>
      </div>
    </nav>
  );
}