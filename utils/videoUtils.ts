export const formatTime = (millis?: number): string => {
  if (!millis) return '0:00';
  const totalSeconds = Math.floor(millis / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
};

export const getVideoStatus = (
  isPlaying?: boolean,
  isBuffering?: boolean
): string => {
  if (isPlaying) return 'Playing';
  if (isBuffering) return 'Buffering...';
  return 'Paused';
};