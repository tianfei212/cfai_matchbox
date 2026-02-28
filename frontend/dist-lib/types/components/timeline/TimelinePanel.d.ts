import React from 'react';
import { Version, Difference, Annotation } from '../../types';
interface TimelinePanelProps {
    versionA: Version;
    versionB: Version;
    shotCode: string;
    currentTime: number;
    setCurrentTime: (frame: number) => void;
    totalFrames: number;
    isLoading: boolean;
    localSplitFrame: number | null;
    setLocalSplitFrame: (frame: number | null) => void;
    localSplitVersionId: string | null;
    setLocalSplitVersionId: (id: string | null) => void;
    isDraggingHandle: boolean;
    setIsDraggingHandle: (isDragging: boolean) => void;
    onTogglePlay: () => void;
    onUpdateVersion: (versionId: string, updates: Partial<Version>) => void;
    differences: Difference[];
    annotations: Annotation[];
    zoom: number;
    setZoom: (zoom: number) => void;
}
export declare const TimelinePanel: React.FC<TimelinePanelProps>;
export {};
