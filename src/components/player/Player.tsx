import { useState, useEffect } from 'react';
import { useFocusable } from '@noriginmedia/norigin-spatial-navigation';
import { useTranslation } from 'react-i18next';
import { useApp } from '../../context/AppContext';

function SidebarItem({ channel, isActive, onSelect }: { channel: any; isActive: boolean; onSelect: () => void }) {
  const { ref, focused } = useFocusable({ onEnterPress: onSelect });
  return (
    <div ref={ref} className={`sidebar-item ${isActive ? 'active' : ''} ${focused ? 'focused' : ''}`} tabIndex={0} onClick={onSelect}>
      <span className="sidebar-name">{channel.name}</span>
      <span className="sidebar-country">{channel.country}</span>
    </div>
  );
}

export default function Player() {
  const { t } = useTranslation();
  const app = useApp();
  const { currentChannel, status, error, queue } = app;
  const [showChannels, setShowChannels] = useState(false);

  // Auto-hide channel list after inactivity
  useEffect(() => {
    if (!showChannels) return;
    const timer = setTimeout(() => setShowChannels(false), 8000);
    return () => clearTimeout(timer);
  }, [showChannels]);

  const { ref: overlayRef, focused: overlayFocused } = useFocusable({
    onEnterPress: () => {
      if (showChannels) setShowChannels(false);
      else setShowChannels(true);
    },
  });

  if (!currentChannel) return null;

  return (
    <>
      {/* Full-screen video container is managed by engine (#ratatv-player) */}
      <div ref={overlayRef} className="player-ui" tabIndex={0}>
        {/* Channel list sidebar (shown on OK) */}
        {showChannels && (
          <div className="channel-sidebar">
            <div className="sidebar-header">
              <h3>{t('nav.live')}</h3>
              <span className="sidebar-hint">OK to close</span>
            </div>
            <div className="sidebar-list">
              {queue.map((ch) => (
                <SidebarItem key={ch.id} channel={ch} isActive={ch.id === currentChannel.id} onSelect={() => app.playChannel(ch)} />
              ))}
            </div>
          </div>
        )}

        {/* Bottom control bar */}
        <div className="player-bar">
          <div className="player-info">
            <div className="player-title">{currentChannel.name}</div>
            <div className="player-sub">{currentChannel.country} · {currentChannel.category}</div>
          </div>
          <div className="player-controls">
            <button className="player-btn" onClick={app.prevChannel}>⏮</button>
            <button className={`player-btn ${overlayFocused ? 'focused' : ''}`} onClick={() => status === 'playing' ? app.pause() : app.resume()}>
              {status === 'playing' ? '⏸' : '▶'}
            </button>
            <button className="player-btn" onClick={app.stop}>⏹ Back</button>
            <button className="player-btn" onClick={app.nextChannel}>⏭</button>
            <button className="player-btn" onClick={app.toggleMute}>{app.muted ? '🔇' : '🔊'}</button>
            {status === 'loading' && <span className="spinner" />}
          </div>
          {error && <div className="player-error">{error}</div>}
        </div>
      </div>
    </>
  );
}