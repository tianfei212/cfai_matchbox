import React from 'react';
import { Version, Annotation, Difference } from '../../types';
interface PlayerAreaProps {
    playerRef: React.RefObject<HTMLDivElement | null>;
    versionA: Version;
    versionB: Version;
    borderColors: {
        a: string;
        b: string;
        c: string;
    };
    paneWidths: {
        left: number;
        middle: number;
        right: number;
    };
    loadingState: {
        active: boolean;
        progress: number;
        target: 'A' | 'B' | null;
    };
    isDraggingOver: 'A' | 'B' | null;
    currentTime: number;
    isPlaying: boolean;
    localSplitFrame: number | null;
    localSplitVersionId: string | null;
    isDraggingHandle: boolean;
    annotations: Annotation[];
    differences: Difference[];
    onAddAnnotation: (annotation: Omit<Annotation, 'id'>, versionId?: string) => void;
    onDrop: (e: React.DragEvent, target: 'A' | 'B') => void;
    onDragOver: (e: React.DragEvent, target: 'A' | 'B') => void;
    onDragLeave: () => void;
    onDividerMouseDown: (divider: 'left' | 'right') => void;
    onResetLayout: () => void;
}
export declare const PlayerArea: React.FC<PlayerAreaProps>;
export {};
