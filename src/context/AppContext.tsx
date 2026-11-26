import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { Channel, Settings, RecentItem } from '../types/channel';
import { storage } from '../services/storage';
import { AudioEngine } from '../services/audioEngine';
import { setLanguage } from '../i18n';

export interface AppContextValue {
  settings: Settings;
  updateSettings: (patch: Partial<Settings>) => void;
  currentChannel: Channel | null;
  status: 'idle' | 'loading' | 'playing' | 'paused' | 'error';
  error: string | null;
  volume: number;
  muted: boolean;
  favorites: Channel[];
  recent: RecentItem[];
  isFavorite: (id: string) => boolean;
  playChannel: (c: Channel) => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
  nextChannel: () => void;
  prevChannel: () => void;
  setVolume: (v: number) => void;
  toggleMute: () => void;
  toggleFavorite: (c: Channel) => void;
  clearRecent: () => void;
  clearFavorites: () => void;
  queue: Channel[];
  setQueue: (q: Channel[]) => void;
  sleepRemaining: number | null;
  setSleepTimer: (m: number | null) => void;
}

const defaultSettings: Settings = { uiLanguage: 'en', defaultVolume: 0.8, autoplay: false, sleepTimerMinutes: null };

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<Settings>(() => storage.get('settings', defaultSettings));
  const [currentChannel, setCurrentChannel] = useState<Channel | null>(null);
  const [status, setStatus] = useState<AppContextValue['status']>('idle');
  const [error, setError] = useState<string | null>(null);
  const [volume, setVolumeState] = useState<number>(() => storage.get('volume', 0.8));
  const [muted, setMuted] = useState<boolean>(() => storage.get('muted', false));
  const [favorites, setFavorites] = useState<Channel[]>(() => storage.get('favorites', []));
  const [recent, setRecent] = useState<RecentItem[]>(() => storage.get('recent', []));
  const [queue, setQueue] = useState<Channel[]>([]);
  const [sleepRemaining, setSleepRemaining] = useState<number | null>(null);

  const engineRef = useRef<AudioEngine | null>(null);

  useEffect(() => {
    const engine = new AudioEngine({
      onStatus: (s) => setStatus(s),
      onError: (m) => setError(m),
      onEnded: () => {},
    });
    engineRef.current = engine;
    engine.setVolume(volume);
    engine.setMuted(muted);
    return () => engine.destroy();
  }, []);

  useEffect(() => { setLanguage(settings.uiLanguage); }, [settings.uiLanguage]);
  useEffect(() => { storage.set('settings', settings); }, [settings]);
  useEffect(() => { storage.set('volume', volume); engineRef.current?.setVolume(volume); }, [volume]);
  useEffect(() => { storage.set('muted', muted); engineRef.current?.setMuted(muted); }, [muted]);
  useEffect(() => { storage.set('favorites', favorites); }, [favorites]);
  useEffect(() => { storage.set('recent', recent); }, [recent]);

  const sleepIntervalRef = useRef<number | null>(null);
  useEffect(() => {
    if (sleepIntervalRef.current) { window.clearInterval(sleepIntervalRef.current); sleepIntervalRef.current = null; }
    if (sleepRemaining === null) return;
    sleepIntervalRef.current = window.setInterval(() => {
      setSleepRemaining((prev) => {
        if (prev === null) return null;
        if (prev <= 1) { engineRef.current?.pause(); return null; }
        return prev - 1;
      });
    }, 1000);
    return () => { if (sleepIntervalRef.current) window.clearInterval(sleepIntervalRef.current); };
  }, [sleepRemaining !== null]);

  const addToRecent = (c: Channel) => {
    setRecent((prev) => {
      const filtered = prev.filter((r) => r.channel.id !== c.id);
      return [{ channel: c, playedAt: Date.now() }, ...filtered].slice(0, 50);
    });
  };

  const playChannel = (c: Channel) => {
    setCurrentChannel(c);
    setError(null);
    engineRef.current?.loadAndPlay(c.url);
    addToRecent(c);
  };

  const pause = () => engineRef.current?.pause();
  const resume = () => engineRef.current?.resume();
  const stop = () => { engineRef.current?.stop(); setCurrentChannel(null); setStatus('idle'); };
  const nextChannel = () => {
    if (!currentChannel || queue.length === 0) return;
    const idx = queue.findIndex((x) => x.id === currentChannel.id);
    const next = queue[(idx + 1) % queue.length];
    if (next) playChannel(next);
  };
  const prevChannel = () => {
    if (!currentChannel || queue.length === 0) return;
    const idx = queue.findIndex((x) => x.id === currentChannel.id);
    const prev = queue[(idx - 1 + queue.length) % queue.length];
    if (prev) playChannel(prev);
  };

  const isFavorite = (id: string) => favorites.some((f) => f.id === id);
  const toggleFavorite = (c: Channel) => {
    setFavorites((prev) => prev.some((f) => f.id === c.id) ? prev.filter((f) => f.id !== c.id) : [c, ...prev]);
  };
  const clearRecent = () => setRecent([]);
  const clearFavorites = () => setFavorites([]);
  const updateSettings = (patch: Partial<Settings>) => setSettings((prev) => ({ ...prev, ...patch }));
  const setSleepTimer = (m: number | null) => {
    if (m === null) { setSleepRemaining(null); updateSettings({ sleepTimerMinutes: null }); }
    else { setSleepRemaining(m * 60); updateSettings({ sleepTimerMinutes: m }); }
  };

  const value: AppContextValue = useMemo(() => ({
    settings, updateSettings, currentChannel, status, error, volume, muted, favorites, recent,
    isFavorite, playChannel, pause, resume, stop, nextChannel, prevChannel,
    setVolume: setVolumeState, toggleMute: () => setMuted((m) => !m),
    toggleFavorite, clearRecent, clearFavorites, queue, setQueue, sleepRemaining, setSleepTimer,
  }), [settings, currentChannel, status, error, volume, muted, favorites, recent, queue, sleepRemaining]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}