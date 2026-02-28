export interface Version {
    id: string;
    name: string;
    status: 'approved' | 'pending' | 'rejected' | 'in_progress';
    author: string;
    timestamp: string;
    thumbnail: string;
    videoUrl?: string;
    description: string;
    timeList: ShotSegment[];
    annotations?: Annotation[];
}
export interface ShotSegment {
    id: string;
    name: string;
    startFrame: number;
    endFrame: number;
}
export interface Shot {
    id: string;
    code: string;
    description: string;
    versions: Version[];
    differences?: Difference[];
}
export interface Annotation {
    id: string;
    frame: number;
    x: number;
    y: number;
    width: number;
    height: number;
    label: string;
    type: 'auto' | 'manual';
    author?: string;
}
export interface Difference {
    id: string;
    frame: number;
    boundingBox: {
        x: number;
        y: number;
        width: number;
        height: number;
    };
    confidence: number;
    description: string;
}
