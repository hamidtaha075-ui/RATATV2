import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { init } from '@noriginmedia/norigin-spatial-navigation';
import './i18n';
import { AppProvider } from './context/AppContext';
import App from './App';
import './index.css';

init({
  debug: false,
  visualDebug: false,
  shouldUseNativeEvents: true,
  shouldFocusDOMNode: true,
});

// Normalize TV remote key codes to standard keys
window.addEventListener('keydown', (e) => {
  // Samsung Tizen back/return key
  if (e.keyCode === 461 || e.keyCode === 10009 || e.keyCode === 10182) {
    e.preventDefault();
    const ev = new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', bubbles: true });
    window.dispatchEvent(ev);
    return;
  }
  // Map numeric key codes to arrow keys if needed
  const keyMap: Record<number, string> = {
    37: 'ArrowLeft', 38: 'ArrowUp', 39: 'ArrowRight', 40: 'ArrowDown',
  };
  if (keyMap[e.keyCode] && e.key !== keyMap[e.keyCode]) {
    // already standard, do nothing
  }
}, true);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <AppProvider>
        <App />
      </AppProvider>
    </HashRouter>
  </StrictMode>,
);