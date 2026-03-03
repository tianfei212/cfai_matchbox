import React from 'react';
interface LoadingOverlayProps {
    progress: number;
    label?: string;
}
export declare const LoadingOverlay: React.FC<LoadingOverlayProps>;
interface PlayerPaneProps {
    title: string;
    versionName: string;
    thumbnail: string;
    videoUrl?: string;
    width: string;
    borderColor?: string;
    isLoading: boolean;
    loadingProgress: number;
    isDraggingOver: boolean;
    onDrop: (e: React.DragEvent) => void;
    onDragOver: (e: React.DragEvent) => void;
    onDragLeave: () => void;
    align?: 'left' | 'right';
    localSplitFrame?: number | null;
    onContextMenu?: (e: React.MouseEvent) => void;
    onMouseDown?: (e: React.MouseEvent) => void;
    onMouseMove?: (e: React.MouseEvent) => void;
    onMouseUp?: (e: React.MouseEvent) => void;
    children?: React.ReactNode;
    isPlaying?: boolean;
    currentTime?: number;
}
export declare const PlayerPane: React.FC<PlayerPaneProps>;
export {};
