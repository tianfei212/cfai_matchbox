import { Difference, Annotation } from '../types';

/**
 * Simulates fetching automated differences from the backend.
 * In a real app, this would be an API call to a computer vision service.
 */
export const fetchDifferences = async (versionAId: string, versionBId: string): Promise<Difference[]> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 800));

  // Mock differences for demonstration
  return [
    {
      id: 'diff-1',
      frame: 24,
      boundingBox: { x: 20, y: 30, width: 15, height: 10 },
      confidence: 0.92,
      description: 'Color shift detected in background'
    },
    {
      id: 'diff-2',
      frame: 45,
      boundingBox: { x: 75, y: 20, width: 10, height: 15 },
      confidence: 0.85,
      description: 'Shadow mismatch on character'
    },
    {
      id: 'diff-3',
      frame: 120,
      boundingBox: { x: 60, y: 45, width: 20, height: 25 },
      confidence: 0.88,
      description: 'Object mismatch: missing prop'
    },
    {
      id: 'diff-4',
      frame: 185,
      boundingBox: { x: 40, y: 10, width: 30, height: 20 },
      confidence: 0.78,
      description: 'Texture artifacting on ceiling'
    },
    {
      id: 'diff-5',
      frame: 200,
      boundingBox: { x: 10, y: 70, width: 12, height: 15 },
      confidence: 0.95,
      description: 'Edge artifacting'
    }
  ];
};

/**
 * Simulates saving a manual annotation to the backend.
 */
export const saveAnnotation = async (annotation: Omit<Annotation, 'id'>): Promise<Annotation> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  return {
    ...annotation,
    id: `manual-${Math.random().toString(36).substr(2, 9)}`
  };
};
