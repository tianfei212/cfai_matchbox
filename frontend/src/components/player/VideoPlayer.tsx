import React, { useRef, useEffect } from 'react';
import { cn } from '../../lib/utils';

interface VideoPlayerProps {
  videoUrl?: string;
  thumbnail: string;
  isPlaying: boolean;
  currentTime: number;
  className?: string;
  isScrubbing?: boolean;
  style?: React.CSSProperties;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({
  videoUrl,
  thumbnail,
  isPlaying,
  currentTime,
  className,
  isScrubbing = false,
  style
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!videoRef.current) return;
    
    if (isPlaying) {
      videoRef.current.play().catch(() => {
        // Handle autoplay restrictions or errors
      });
    } else {
      videoRef.current.pause();
    }
  }, [isPlaying]);

  useEffect(() => {
    if (!videoRef.current) return;
    
    const targetTime = currentTime / 24; // Assuming 24fps
    if (Math.abs(videoRef.current.currentTime - targetTime) > 0.1) {
      videoRef.current.currentTime = targetTime;
    }
  }, [currentTime]);

  if (videoUrl) {
    return (
      <video
        ref={videoRef}
        src={videoUrl}
        poster={thumbnail}
        controls={false}
        playsInline
        className={cn(
          "w-full h-full object-contain transition-all duration-75 select-none",
          isScrubbing ? "brightness-125 contrast-110" : "",
          className
        )}
        style={style}
      />
    );
  }

  return (
    <img 
      src={thumbnail} 
      draggable={false}
      className={cn(
        "w-full h-full object-contain transition-all duration-75 select-none",
        isScrubbing ? "brightness-125 contrast-110" : "",
        className
      )}
      alt="Video Thumbnail"
      referrerPolicy="no-referrer"
      style={style}
    />
  );
};
