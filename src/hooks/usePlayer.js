import { createContext, useContext, useState, useRef } from 'react';

const Ctx = createContext(null);

export function PlayerProvider({ children }) {
  const [currentTrack, setCurrentTrack] = useState(null);
  const [queue, setQueue] = useState([]);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const timer = useRef(null);

  function play(track, q) {
    setCurrentTrack(track);
    setPlaying(true);
    setProgress(0);
    if (q) setQueue(q);
    clearInterval(timer.current);
    timer.current = setInterval(() => {
      setProgress(p => { if (p >= 100) { clearInterval(timer.current); return 100; } return p + 0.25; });
    }, 300);
  }

  function pause() { setPlaying(false); clearInterval(timer.current); }
  function resume() {
    setPlaying(true);
    timer.current = setInterval(() => setProgress(p => p >= 100 ? 100 : p + 0.25), 300);
  }
  function skip(dir) {
    if (!queue.length || !currentTrack) return;
    const i = queue.findIndex(t => t.id === currentTrack.id);
    play(queue[(i + dir + queue.length) % queue.length], queue);
  }

  return <Ctx.Provider value={{ currentTrack, playing, progress, play, pause, resume, skip }}>{children}</Ctx.Provider>;
}

export const usePlayer = () => useContext(Ctx);
