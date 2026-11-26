const PREFIX = 'ratatv:';
export const storage = {
  get<T>(key: string, fallback: T): T {
    try { const r = localStorage.getItem(PREFIX + key); return r === null ? fallback : JSON.parse(r); } catch { return fallback; }
  },
  set<T>(key: string, value: T): void {
    try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); } catch {}
  },
  remove(key: string): void { try { localStorage.removeItem(PREFIX + key); } catch {} },
  clearAll(): void {
    try { Object.keys(localStorage).filter(k => k.startsWith(PREFIX)).forEach(k => localStorage.removeItem(k)); } catch {}
  },
};