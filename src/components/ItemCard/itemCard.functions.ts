import type { ItemCategory } from '@/constants/categories';

// "PLACES" while planned, "PLACES / COMPLETED ✦" once done.
export function metadataText(category: ItemCategory, completed: boolean): string {
  const name = category.toUpperCase();
  return completed ? `${name} / COMPLETED ✦` : name;
}
