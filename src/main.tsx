import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import './i18n';
import { AppProvider } from './context/AppContext';
import App from './App';
import './index.css';

// Make all interactive elements focusable for TV remote
if (typeof document !== 'undefined') {
  const makeFocusable = () => {
    document.querySelectorAll('a, button, [role="button"], .channel-card, .cat-card, .country-card, .nav-item, .topnav-item, .player-btn, .sidebar-item, [data-focusable]').forEach((el) => {
      if (!el.hasAttribute('tabindex')) {
        (el as HTMLElement).setAttribute('tabindex', '0');
      }
    });
  };
  // Run on DOM changes
  const observer = new MutationObserver(() => { makeFocusable(); });
  if (document.body) {
    observer.observe(document.body, { childList: true, subtree: true });
    makeFocusable();
  } else {
    document.addEventListener('DOMContentLoaded', () => {
      observer.observe(document.body, { childList: true, subtree: true });
      makeFocusable();
    });
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <AppProvider>
        <App />
      </AppProvider>
    </HashRouter>
  </StrictMode>,
);