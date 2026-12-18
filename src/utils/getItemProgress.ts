// Itinerary progress for an item card: done entries out of total entries.
// An item with no itinerary has no progress (it shows only Planned or Completed).
export function getItemProgress(entries: { done: boolean }[]): { done: number; total: number } | undefined {
  if (entries.length === 0) return undefined;
  return { done: entries.filter((entry) => entry.done).length, total: entries.length };
}
