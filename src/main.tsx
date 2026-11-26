import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import './i18n';
import { AppProvider } from './context/AppContext';
import App from './App';
import './index.css';

// TV Remote Navigation Handler
(function() {
  // Normalize key codes from various TV remotes
  function getKey(e: KeyboardEvent): string {
    const code = e.keyCode || e.which;
    // Back/Return keys (Samsung: 461, LG: 10182/461, Android: 4)
    if (code === 461 || code === 10009 || code === 10182 || code === 4 || code === 27) return 'Back';
    // OK/Enter
    if (code === 13 || code === 65385 || code === 195 || code === 23) return 'Enter';
    // Arrow keys
    if (code === 37 || code === 29460) return 'Left';
    if (code === 38 || code === 29461) return 'Up';
    if (code === 39 || code === 29462) return 'Right';
    if (code === 40 || code === 29463) return 'Down';
    // Also check e.key
    if (e.key === 'ArrowLeft' || e.key === 'Left') return 'Left';
    if (e.key === 'ArrowUp' || e.key === 'Up') return 'Up';
    if (e.key === 'ArrowRight' || e.key === 'Right') return 'Right';
    if (e.key === 'ArrowDown' || e.key === 'Down') return 'Down';
    if (e.key === 'Enter' || e.key === 'OK') return 'Enter';
    if (e.key === 'Escape' || e.key === 'Back' || e.key === 'Backspace') return 'Back';
    return '';
  }

  // Find all focusable elements (visible only)
  function getFocusables(): HTMLElement[] {
    const els = document.querySelectorAll('[tabindex="0"], a[href], button, input, select, [data-focusable="true"]');
    const result: HTMLElement[] = [];
    els.forEach((el) => {
      const htmlEl = el as HTMLElement;
      const rect = htmlEl.getBoundingClientRect();
      // Only include visible elements
      if (rect.width > 0 && rect.height > 0) {
        result.push(htmlEl);
      }
    });
    return result;
  }

  // Find the best next element in a direction
  function findNext(current: HTMLElement, direction: string): HTMLElement | null {
    const elements = getFocusables();
    if (elements.length === 0) return null;
    const rect = current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    let best: HTMLElement | null = null;
    let bestScore = Infinity;

    for (const el of elements) {
      if (el === current) continue;
      const r = el.getBoundingClientRect();
      const ex = r.left + r.width / 2;
      const ey = r.top + r.height / 2;
      const dx = ex - cx;
      const dy = ey - cy;

      let inDirection = false;
      if (direction === 'Right' && dx > 5) inDirection = true;
      if (direction === 'Left' && dx < -5) inDirection = true;
      if (direction === 'Down' && dy > 5) inDirection = true;
      if (direction === 'Up' && dy < -5) inDirection = true;

      if (inDirection) {
        // Calculate score: prefer elements close in the primary direction
        // and close in the secondary (perpendicular) direction
        const primaryDist = (direction === 'Right' || direction === 'Left') ? Math.abs(dx) : Math.abs(dy);
        const secondaryDist = (direction === 'Right' || direction === 'Left') ? Math.abs(dy) : Math.abs(dx);
        const score = primaryDist + secondaryDist * 3;
        if (score < bestScore) {
          bestScore = score;
          best = el;
        }
      }
    }
    return best;
  }

  // Global keydown handler
  document.addEventListener('keydown', (e) => {
    const key = getKey(e);

    if (key === 'Back') {
      e.preventDefault();
      e.stopPropagation();
      // Check if player is active
      const player = document.getElementById('ratatv-player');
      if (player && player.style.display !== 'none') {
        // Stop playback
        const stopBtns = document.querySelectorAll('.player-btn');
        for (const b of stopBtns) {
          if (b.textContent?.includes('⏹')) { (b as HTMLElement).click(); return; }
        }
      }
      // Go back
      window.history.back();
      return;
    }

    if (key === 'Enter') {
      e.preventDefault();
      const active = document.activeElement as HTMLElement;
      if (active) {
        active.click();
        active.focus();
      }
      return;
    }

    if (['Left', 'Right', 'Up', 'Down'].includes(key)) {
      e.preventDefault();
      const active = document.activeElement as HTMLElement;
      let target: HTMLElement | null = null;

      if (!active || active === document.body) {
        const els = getFocusables();
        if (els.length > 0) target = els[0];
      } else {
        target = findNext(active, key);
      }

      if (target) {
        target.focus();
        target.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
      }
      return;
    }
  }, true);

  // Auto-focus first element on load
  function autoFocus() {
    const els = getFocusables();
    if (els.length > 0 && document.activeElement === document.body) {
      els[0].focus();
    }
  }

  // Run auto-focus after DOM changes
  const observer = new MutationObserver(() => {
    setTimeout(autoFocus, 100);
  });
  observer.observe(document.body, { childList: true, subtree: true });

  // Initial focus
  setTimeout(autoFocus, 500);
  setTimeout(autoFocus, 1500);
})();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <AppProvider>
        <App />
      </AppProvider>
    </HashRouter>
  </StrictMode>,
);