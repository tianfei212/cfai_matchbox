import { useState, useEffect } from 'react';

export function usePlayback(totalFrames: number) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);

  const togglePlay = () => setIsPlaying(!isPlaying);

  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime((prev) => (prev + 1) % totalFrames);
      }, 1000 / 24);
    }
    return () => clearInterval(interval);
  }, [isPlaying, totalFrames]);

  return {
    isPlaying,
    currentTime,
    setCurrentTime,
    togglePlay
  };
}
