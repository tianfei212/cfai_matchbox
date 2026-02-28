import React from 'react';
import { Annotation, Difference, Version } from '../../types';
interface SidebarProps {
    isOpen: boolean;
    onToggle: () => void;
    activeTab: 'history' | 'diffs' | 'qcA' | 'qcB';
    onTabChange: (tab: 'history' | 'diffs' | 'qcA' | 'qcB') => void;
    versions: Version[];
    activeVersionAId: string;
    onSelectA: (v: Version) => void;
    onSelectB: (v: Version) => void;
    versionA: Version;
    versionB: Version;
    differences: Difference[];
    annotations: Annotation[];
    onSeek: (frame: number) => void;
}
export declare const Sidebar: React.FC<SidebarProps>;
export {};
