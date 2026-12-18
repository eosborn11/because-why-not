// Percent of a progress bar to fill, clamped to 0 to 100.
export function getFillPercent(done: number, total: number): number {
  if (total <= 0) return 0;
  return Math.min(100, Math.max(0, (done / total) * 100));
}
