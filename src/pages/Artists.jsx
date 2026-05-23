import { useState, useEffect } from 'react';
import { apiGetArtists, apiGetArtistTracks } from '../services/api';
import TrackCard from '../components/TrackCard';

export default function Artists() {
  const [artists, setArtists] = useState([]);
  const [tracks, setTracks] = useState([]);
  const [active, setActive] = useState(null);
  const [label, setLabel] = useState('');

  useEffect(() => {
    apiGetArtists().then(data => setArtists(data.artists || [])).catch(() => {});
  }, []);

  function selectArtist(a) {
    setActive(a.id); setLabel(a.name);
    apiGetArtistTracks(a.id).then(data => setTracks(data.tracks || [])).catch(() => {});
  }

  return (
    <div style={{ padding: '1.5rem 2rem' }}>
      <div className="section-label" style={{ padding: 0, marginBottom: '1rem' }}>Browse Artists</div>
      <div className="artist-grid">
        {artists.map(a => (
          <div key={a.id} className={'artist-card' + (active === a.id ? ' active-artist' : '')} onClick={() => selectArtist(a)}>
            <div className="artist-avatar" style={{ background: 'rgba(232,184,75,0.15)' }}>🎵</div>
            <div className="artist-name">{a.name}</div>
            <div className="artist-genre">{a.genre}</div>
          </div>
        ))}
      </div>
      {tracks.length > 0 && (
        <div style={{ marginTop: '2rem' }}>
          <div className="section-label" style={{ padding: 0, marginBottom: '1rem' }}>Tracks by {label}</div>
          <div className="results-grid">{tracks.map(t => <TrackCard key={t.id} track={t} queue={tracks} />)}</div>
        </div>
      )}
    </div>
  );
}
