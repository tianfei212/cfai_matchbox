import React from 'react';
import { Annotation, Difference } from '../../types';
interface AnnotationOverlayProps {
    annotations: Annotation[];
    differences: Difference[];
    currentTime: number;
}
export declare const AnnotationOverlay: React.FC<AnnotationOverlayProps>;
export {};
