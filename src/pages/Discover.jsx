import { useState, useEffect } from 'react';
import { apiGetTracks } from '../services/api';
import TrackCard from '../components/TrackCard';

const MOODS = [
  { id: 'happy', emoji: '☀️', name: 'Happy', desc: 'Uplifting vibes' },
  { id: 'chill', emoji: '🌿', name: 'Chill', desc: 'Laid-back flow' },
  { id: 'sad', emoji: '🌧️', name: 'Melancholy', desc: 'Emotional depth' },
  { id: 'hype', emoji: '🔥', name: 'Hype', desc: 'Full energy' },
  { id: 'focus', emoji: '🎯', name: 'Focus', desc: 'Deep work' },
  { id: 'romantic', emoji: '🌹', name: 'Romantic', desc: 'Tender moments' },
];
const GENRES = ['All', 'Pop', 'Hip-Hop', 'R&B', 'Electronic', 'Indie', 'Jazz', 'Rock', 'Lo-fi', 'Latin'];

export default function Discover({ search }) {
  const [tracks, setTracks] = useState([]);
  const [mood, setMood] = useState('');
  const [genre, setGenre] = useState('All');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    const params = {};
    if (mood) params.mood = mood;
    if (genre !== 'All') params.genre = genre;
    if (search) params.search = search;
    const t = setTimeout(() => {
      apiGetTracks(params).then(data => { setTracks(data.tracks || []); setLoading(false); }).catch(() => setLoading(false));
    }, 300);
    return () => clearTimeout(t);
  }, [mood, genre, search]);

  return (
    <div>
      <div className="hero">
        <h1>Find your <em>sound</em></h1>
        <p>Discover music by mood, genre, or search</p>
      </div>
      <div className="section">
        <div className="section-label">How are you feeling?</div>
        <div className="mood-grid">
          {MOODS.map(m => (
            <div key={m.id} className={'mood-card mood-' + m.id + (mood === m.id ? ' selected' : '')} onClick={() => setMood(mood === m.id ? '' : m.id)}>
              <div className="emoji">{m.emoji}</div>
              <div className="name">{m.name}</div>
              <div className="desc">{m.desc}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="section">
        <div className="section-label">Genre</div>
        <div className="genre-row">
          {GENRES.map(g => (
            <button key={g} className={'genre-pill' + (genre === g ? ' active' : '')} onClick={() => setGenre(g)}>{g}</button>
          ))}
        </div>
      </div>
      <div className="section">
        <div className="section-label">{loading ? 'Loading...' : tracks.length + ' tracks'}</div>
        <div className="results-grid">
          {tracks.map(t => <TrackCard key={t.id} track={t} queue={tracks} />)}
        </div>
      </div>
    </div>
  );
}
