import { useFocusable } from '@noriginmedia/norigin-spatial-navigation';
import { useApp } from '../../context/AppContext';

export default function ChannelCard({ channel }: { channel: any }) {
  const app = useApp();
  const { ref, focused } = useFocusable({
    onEnterPress: () => app.playChannel(channel),
  });

  return (
    <div ref={ref} className={`channel-card ${focused ? 'focused' : ''}`} tabIndex={0}>
      <div className="channel-thumb">
        {channel.logo ? (
          <img src={channel.logo} alt="" onError={(e) => ((e.target as HTMLImageElement).style.display = 'none')} />
        ) : (
          <span>📺</span>
        )}
      </div>
      <div className="channel-info">
        <div className="channel-name">{channel.name}</div>
        <div className="channel-meta">
          {channel.country} · {channel.category}
          {channel.stable && <span className="live-badge">LIVE</span>}
        </div>
      </div>
    </div>
  );
}