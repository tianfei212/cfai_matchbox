import React from 'react';
import { Annotation, Difference } from '../../types';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

interface AnnotationOverlayProps {
  annotations: Annotation[];
  differences: Difference[];
  currentTime: number;
}

export const AnnotationOverlay: React.FC<AnnotationOverlayProps> = ({
  annotations,
  differences,
  currentTime
}) => {
  const currentAnnotations = annotations.filter(a => a.frame === currentTime);
  const currentDifferences = differences.filter(d => d.frame === currentTime);

  return (
    <div className="absolute inset-0 pointer-events-none z-30">
      {/* Automated Differences (Red) */}
      {currentDifferences.map(diff => (
        <motion.div
          key={diff.id}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute border-2 border-red-500"
          style={{
            left: `${diff.boundingBox.x}%`,
            top: `${diff.boundingBox.y}%`,
            width: `${diff.boundingBox.width}%`,
            height: `${diff.boundingBox.height}%`,
          }}
        >
          <div className="absolute -top-6 left-0 bg-red-500 text-white text-[10px] px-1 py-0.5 rounded whitespace-nowrap font-bold shadow-lg">
            DIFF: {diff.description} ({Math.round(diff.confidence * 100)}%)
          </div>
        </motion.div>
      ))}

      {/* Version-specific Annotations (AI QC = Red, Manual = Blue) */}
      {currentAnnotations.map(ann => (
        <motion.div
          key={ann.id}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className={cn(
            "absolute border-2",
            ann.type === 'auto' ? "border-red-500" : "border-blue-400"
          )}
          style={{
            left: `${ann.x}%`,
            top: `${ann.y}%`,
            width: `${ann.width}%`,
            height: `${ann.height}%`,
          }}
        >
          <div className={cn(
            "absolute -top-6 left-0 text-white text-[10px] px-1 py-0.5 rounded whitespace-nowrap font-bold shadow-lg",
            ann.type === 'auto' ? "bg-red-500" : "bg-blue-400"
          )}>
            {ann.type === 'auto' ? 'QC: ' : ''}{ann.label} {ann.author ? `• ${ann.author}` : ''}
          </div>
        </motion.div>
      ))}
    </div>
  );
};
