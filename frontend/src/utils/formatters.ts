export const formatTimecode = (frame: number) => {
  const hours = Math.floor(frame / (24 * 3600));
  const minutes = Math.floor((frame % (24 * 3600)) / (24 * 60));
  const seconds = Math.floor((frame % (24 * 60)) / 24);
  const frames = frame % 24;
  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}:${frames.toString().padStart(2, '0')}`;
};
