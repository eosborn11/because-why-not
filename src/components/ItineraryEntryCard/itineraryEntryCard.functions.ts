import type { ItineraryCategory } from '@/constants/categories';

// "01 / PLACES"
export function entryMetadata(order: number, category: ItineraryCategory): string {
  return `${String(order).padStart(2, '0')} / ${category.toUpperCase()}`;
}
