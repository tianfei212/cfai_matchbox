import React from 'react';
interface PlaybackControlsProps {
    isPlaying: boolean;
    currentTime: number;
    totalFrames: number;
    onTogglePlay: () => void;
    onSeek: (frame: number) => void;
}
export declare const PlaybackControls: React.FC<PlaybackControlsProps>;
export {};
