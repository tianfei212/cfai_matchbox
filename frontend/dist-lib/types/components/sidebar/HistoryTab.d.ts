import React from 'react';
import { Version } from '../../types';
interface HistoryTabProps {
    versions: Version[];
    activeVersionAId: string;
    onSelectA: (v: Version) => void;
    onSelectB: (v: Version) => void;
}
export declare const HistoryTab: React.FC<HistoryTabProps>;
export {};
