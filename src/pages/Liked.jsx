import { useState, useEffect } from 'react';
import { apiGetLiked } from '../services/api';
import { useAuth } from '../hooks/useAuth';
import TrackCard from '../components/TrackCard';

export default function Liked() {
  const { user } = useAuth();
  const [liked, setLiked] = useState([]);

  useEffect(() => {
    if (!user) return;
    apiGetLiked().then(data => setLiked(data.liked || [])).catch(() => {});
  }, [user]);

  if (!user) return <div style={{ padding: '4rem 2rem', textAlign: 'center', color: 'rgba(255,255,255,0.4)' }}>Please log in to see your liked tracks.</div>;

  return (
    <div style={{ padding: '1.5rem 2rem' }}>
      <div className="section-label" style={{ padding: 0, marginBottom: '1rem' }}>Liked Tracks ({liked.length})</div>
      {liked.length === 0
        ? <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '14px' }}>No liked tracks yet. Click ♥ on any song!</p>
        : <div className="results-grid">{liked.map(t => <TrackCard key={t.id} track={t} queue={liked} />)}</div>
      }
    </div>
  );
}
