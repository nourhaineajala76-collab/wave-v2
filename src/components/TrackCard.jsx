import { useState } from 'react';
import { usePlayer } from '../hooks/usePlayer';
import { useAuth } from '../hooks/useAuth';
import { apiLikeTrack, apiUnlikeTrack } from '../services/api';

const BG = {
  happy: 'rgba(232,184,75,0.2)', chill: 'rgba(29,158,117,0.2)',
  sad: 'rgba(55,138,221,0.2)', hype: 'rgba(216,90,48,0.2)',
  focus: 'rgba(127,119,221,0.2)', romantic: 'rgba(212,83,126,0.2)'
};

export default function TrackCard({ track, queue }) {
  const { play } = usePlayer();
  const { user } = useAuth();
  const [liked, setLiked] = useState(false);

  function handleLike(e) {
    e.stopPropagation();
    if (!user) { alert('Please log in to like tracks'); return; }
    if (liked) { apiUnlikeTrack(track.id); setLiked(false); }
    else { apiLikeTrack(track.id); setLiked(true); }
  }

  return (
    <div className="track-card" onClick={() => play(track, queue || [])}>
      <div className="track-art" style={{ background: BG[track.mood] || '#1a1a2e' }}>
        <span style={{ fontSize: '2rem' }}>{track.art_emoji || '🎵'}</span>
        <div className="play-btn">▶</div>
      </div>
      <button className={'like-btn' + (liked ? ' liked' : '')} onClick={handleLike}>♥</button>
      <div className="track-title">{track.title}</div>
      <div className="track-artist">{track.artist_name}</div>
      <div className="track-meta">{track.genre} · {track.duration}</div>
    </div>
  );
}
