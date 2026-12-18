import { homeStatus, sampleItems, type HomeStatus, type SampleItem } from '@/constants/sample-data';

// Where the Home list gets its items. For now it returns the sample items; the Logic cards
// swap this for the Items store, so the screen never changes.
export function useItems(): { items: SampleItem[]; status: HomeStatus } {
  return { items: sampleItems, status: homeStatus };
}
