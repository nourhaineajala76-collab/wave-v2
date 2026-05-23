import { usePlayer } from '../hooks/usePlayer';

export default function PlayerBar() {
  const { currentTrack, playing, progress, pause, resume, skip } = usePlayer();
  const elapsed = Math.floor((progress / 100) * 212);
  const fmt = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');

  return (
    <div className="player-bar">
      <div className="now-art" style={{ background: 'rgba(232,184,75,0.15)' }}>
        {currentTrack ? currentTrack.art_emoji || '🎵' : '♪'}
      </div>
      <div className="now-info">
        <div className="now-title">{currentTrack ? currentTrack.title : 'Select a track to play'}</div>
        <div className="now-artist">{currentTrack ? currentTrack.artist_name : '—'}</div>
      </div>
      <div className="player-controls">
        <button className="ctrl-btn" onClick={() => skip(-1)}>⏮</button>
        <button className="ctrl-btn play" onClick={() => playing ? pause() : resume()}>
          {playing ? '⏸' : '▶'}
        </button>
        <button className="ctrl-btn" onClick={() => skip(1)}>⏭</button>
      </div>
      <div className="progress-wrap">
        <span>{fmt(elapsed)}</span>
        <div className="progress-bar"><div className="progress-fill" style={{ width: progress + '%' }} /></div>
        <span>3:32</span>
      </div>
    </div>
  );
}
