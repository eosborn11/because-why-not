import { sampleItems, type SampleItem } from '@/constants/sample-data';

// One item by id, plus its place in the list ("ITEM 01 / 04"). For now it reads the sample items;
// the Logic cards swap this for the Items store, so the screen never changes.
export function useItem(id: string | undefined): { item?: SampleItem; index: number; total: number } {
  const index = sampleItems.findIndex((item) => item.id === id);
  return { item: index >= 0 ? sampleItems[index] : undefined, index, total: sampleItems.length };
}
