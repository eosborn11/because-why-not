// How many items are completed, for the "1 of 4 completed" count on Home.
// Works on any list of objects with a `completed` flag, so the Items store can reuse it.
export function getCompletedCount(items: { completed: boolean }[]): { done: number; total: number } {
  return { done: items.filter((item) => item.completed).length, total: items.length };
}
