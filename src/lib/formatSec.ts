export function formatSec(seconds: number) {
  const sec = Math.floor(seconds % 60)
  
  return sec;
}