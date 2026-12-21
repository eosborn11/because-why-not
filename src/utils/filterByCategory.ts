import type { ItemCategory } from '@/constants/categories';

export type CategoryFilter = 'All' | ItemCategory;

// Keeps only the items in the chosen category. "All" keeps everything. Returns a new array in the same order.
export function filterByCategory<T extends { category: ItemCategory }>(items: T[], filter: CategoryFilter): T[] {
  if (filter === 'All') return [...items];
  return items.filter((item) => item.category === filter);
}
