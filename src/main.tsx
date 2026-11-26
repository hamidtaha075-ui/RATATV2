import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import './i18n';
import { AppProvider } from './context/AppContext';
import App from './App';
import './index.css';

// Make all interactive elements focusable for TV remote
(function() {
  function makeFocusable() {
    var els = document.querySelectorAll('a, button, [role="button"], .channel-card, .cat-card, .country-card, .nav-item, .topnav-item, .player-btn, .sidebar-item, [data-focusable]');
    for (var i = 0; i < els.length; i++) {
      if (!els[i].hasAttribute('tabindex')) {
        (els[i] as HTMLElement).setAttribute('tabindex', '0');
      }
    }
  }
  if (document.body) {
    var obs = new MutationObserver(function() { makeFocusable(); });
    obs.observe(document.body, { childList: true, subtree: true });
    makeFocusable();
  } else {
    document.addEventListener('DOMContentLoaded', function() {
      var obs = new MutationObserver(function() { makeFocusable(); });
      obs.observe(document.body, { childList: true, subtree: true });
      makeFocusable();
    });
  }
})();

// Simple TV remote key handler
document.addEventListener('keydown', function(e) {
  var code = e.keyCode || e.which || 0;
  // Back keys
  if (code === 4 || code === 27 || code === 461 || code === 10009 || code === 10182) {
    e.preventDefault();
    // Try to find and click stop/back
    var stopBtns = document.querySelectorAll('.player-btn');
    for (var i = 0; i < stopBtns.length; i++) {
      if (stopBtns[i].textContent && stopBtns[i].textContent.indexOf('⏹') !== -1) {
        (stopBtns[i] as HTMLElement).click();
        return;
      }
    }
    window.history.back();
    return;
  }
  // Enter/OK keys
  if (code === 13 || code === 23 || code === 66) {
    e.preventDefault();
    var active = document.activeElement as HTMLElement;
    if (active) active.click();
    return;
  }
  // Arrow keys (standard + Android TV)
  if (code === 37 || code === 21) { e.preventDefault(); moveFocus('left'); return; }
  if (code === 38 || code === 19) { e.preventDefault(); moveFocus('up'); return; }
  if (code === 39 || code === 22) { e.preventDefault(); moveFocus('right'); return; }
  if (code === 40 || code === 20) { e.preventDefault(); moveFocus('down'); return; }
}, true);

function moveFocus(dir: string) {
  var els = document.querySelectorAll('[tabindex="0"]');
  var arr = Array.prototype.slice.call(els).filter(function(el) {
    var r = (el as HTMLElement).getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  });
  if (arr.length === 0) return;
  var active = document.activeElement as HTMLElement;
  if (!active || active === document.body) { (arr[0] as HTMLElement).focus(); return; }
  var rect = active.getBoundingClientRect();
  var cx = rect.left + rect.width / 2;
  var cy = rect.top + rect.height / 2;
  var best: HTMLElement | null = null;
  var bestScore = Infinity;
  for (var i = 0; i < arr.length; i++) {
    var el = arr[i] as HTMLElement;
    if (el === active) continue;
    var r = el.getBoundingClientRect();
    var ex = r.left + r.width / 2;
    var ey = r.top + r.height / 2;
    var dx = ex - cx;
    var dy = ey - cy;
    var valid = false;
    if (dir === 'right' && dx > 5) valid = true;
    if (dir === 'left' && dx < -5) valid = true;
    if (dir === 'down' && dy > 5) valid = true;
    if (dir === 'up' && dy < -5) valid = true;
    if (valid) {
      var primary = (dir === 'right' || dir === 'left') ? Math.abs(dx) : Math.abs(dy);
      var secondary = (dir === 'right' || dir === 'left') ? Math.abs(dy) : Math.abs(dx);
      var score = primary + secondary * 3;
      if (score < bestScore) { bestScore = score; best = el; }
    }
  }
  if (best) {
    best.focus();
    best.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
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