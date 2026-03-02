import React from 'react';
interface VideoPlayerProps {
    videoUrl?: string;
    thumbnail: string;
    isPlaying: boolean;
    currentTime: number;
    className?: string;
    isScrubbing?: boolean;
    style?: React.CSSProperties;
}
export declare const VideoPlayer: React.FC<VideoPlayerProps>;
export {};
