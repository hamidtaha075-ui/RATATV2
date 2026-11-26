import { useFocusable } from '@noriginmedia/norigin-spatial-navigation';
import { useApp } from '../../context/AppContext';

export default function Player() {
  const app = useApp();
  const { currentChannel, status, error } = app;

  const { ref, focused } = useFocusable({
    onEnterPress: () => { if (status === 'playing') app.pause(); else app.resume(); },
  });

  if (!currentChannel) return null;

  return (
    <div id="ratatv-player-bar" className="player-overlay-bar">
      <div className="player-info">
        <div className="player-logo placeholder">📺</div>
        <div>
          <div className="player-title">{currentChannel.name}</div>
          <div className="player-sub">{currentChannel.country} · {currentChannel.category}</div>
        </div>
      </div>
      <div ref={ref} className={`player-btn ${focused ? 'focused' : ''}`} tabIndex={0} onClick={() => status === 'playing' ? app.pause() : app.resume()}>
        {status === 'playing' ? '⏸' : '▶'}
      </div>
      <button className="player-btn" onClick={app.stop}>⏹</button>
      <button className="player-btn" onClick={app.prevChannel}>⏮</button>
      <button className="player-btn" onClick={app.nextChannel}>⏭</button>
      <button className="player-btn" onClick={app.toggleMute}>{app.muted ? '🔇' : '🔊'}</button>
      {status === 'loading' && <span className="spinner" />}
      {error && <div className="player-error">{error}</div>}
    </div>
  );
}