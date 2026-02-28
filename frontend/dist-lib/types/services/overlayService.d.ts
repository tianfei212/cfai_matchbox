import { Difference, Annotation } from '../types';
/**
 * Simulates fetching automated differences from the backend.
 * In a real app, this would be an API call to a computer vision service.
 */
export declare const fetchDifferences: (versionAId: string, versionBId: string) => Promise<Difference[]>;
/**
 * Simulates saving a manual annotation to the backend.
 */
export declare const saveAnnotation: (annotation: Omit<Annotation, "id">) => Promise<Annotation>;
