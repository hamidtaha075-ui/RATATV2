import { useEffect } from 'react';
import { useNavigate, Outlet } from 'react-router-dom';
import TopNav from './TopNav';
import Player from '../player/Player';
import { useApp } from '../../context/AppContext';

export default function Layout({ children }: { children?: React.ReactNode }) {
  const navigate = useNavigate();
  const app = useApp();
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Backspace') {
        if (app.currentChannel) app.stop();
        else navigate(-1);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [app, navigate]);
  return (
    <div className="app-shell">
      <TopNav />
      <main className="app-main">{children ?? <Outlet />}</main>
      <Player />
    </div>
  );
}