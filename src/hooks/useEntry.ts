import { sampleItems, type SampleEntry, type SampleItem } from '@/constants/sample-data';

// One itinerary entry by id, plus the item it belongs to. For now it reads the sample items;
// the Logic cards swap this for the store, so the screen never changes.
export function useEntry(entryId: string | undefined): { entry?: SampleEntry; item?: SampleItem } {
  const item = sampleItems.find((candidate) => candidate.entries.some((entry) => entry.id === entryId));
  const entry = item?.entries.find((candidate) => candidate.id === entryId);
  return { entry, item };
}
