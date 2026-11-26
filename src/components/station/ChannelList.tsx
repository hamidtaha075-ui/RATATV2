import ChannelCard from './ChannelCard';

export default function ChannelList({ channels, loading, empty }: { channels: any[]; loading?: boolean; empty?: string }) {
  if (loading) return <div className="loading">{empty ? '' : 'Loading...'}</div>;
  if (!channels || channels.length === 0) return <div className="empty">{empty || 'No channels'}</div>;
  return (
    <div className="row-scroll">
      {channels.map((c) => (
        <ChannelCard key={c.id} channel={c} />
      ))}
    </div>
  );
}