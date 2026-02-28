import React from 'react';
import { Annotation, Difference } from '../../types';
interface AiDiffsTabProps {
    differences: Difference[];
    annotations: Annotation[];
    onSeek: (frame: number) => void;
}
export declare const AiDiffsTab: React.FC<AiDiffsTabProps>;
export {};
