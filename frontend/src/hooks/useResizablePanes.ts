import { useState, useEffect, RefObject } from 'react';

export function useResizablePanes(playerRef: RefObject<HTMLDivElement | null>) {
  const [paneWidths, setPaneWidths] = useState({ left: 33.33, middle: 33.34, right: 33.33 });
  const [isDraggingDivider, setIsDraggingDivider] = useState<'left' | 'right' | null>(null);

  const handleMouseMove = (e: MouseEvent) => {
    if (!playerRef.current || !isDraggingDivider) return;
    
    const rect = playerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const totalWidth = rect.width;
    const percentage = (x / totalWidth) * 100;

    if (isDraggingDivider === 'left') {
      const newLeft = Math.max(5, Math.min(percentage, 100 - paneWidths.right - 10));
      setPaneWidths(prev => ({
        ...prev,
        left: newLeft,
        middle: 100 - newLeft - prev.right
      }));
    } else if (isDraggingDivider === 'right') {
      const newRight = Math.max(5, Math.min(100 - percentage, 100 - paneWidths.left - 10));
      setPaneWidths(prev => ({
        ...prev,
        right: newRight,
        middle: 100 - prev.left - newRight
      }));
    }
  };

  useEffect(() => {
    if (isDraggingDivider) {
      window.addEventListener('mousemove', handleMouseMove);
      const handleMouseUp = () => setIsDraggingDivider(null);
      window.addEventListener('mouseup', handleMouseUp);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDraggingDivider, paneWidths]);

  return {
    paneWidths,
    setPaneWidths,
    setIsDraggingDivider
  };
}
