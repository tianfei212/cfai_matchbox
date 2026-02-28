import React from 'react';
import { Version } from '../../types';
interface QCTabProps {
    title: string;
    version: Version;
    onSeek: (frame: number) => void;
}
export declare const QCTab: React.FC<QCTabProps>;
export {};
