// Planned items first, completed items last. Keeps each group in its original order.
// Returns a new array and leaves the original alone.
export function sortCompletedLast<T extends { completed: boolean }>(items: T[]): T[] {
  return [...items.filter((item) => !item.completed), ...items.filter((item) => item.completed)];
}
