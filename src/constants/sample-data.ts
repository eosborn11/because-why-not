import type { ItemCategory, ItineraryCategory } from './categories';

// Fake content the UI cards run on, copied from the Figma frames. The Logic cards replace it with real data
// and the Release prep card deletes this file. Nothing here is saved anywhere.

export type SampleEntry = {
  id: string;
  category: ItineraryCategory;
  title: string;
  location?: string;
  notes?: string;
  done: boolean;
};

export type SampleItem = {
  id: string;
  category: ItemCategory;
  title: string;
  notes: string;
  completed: boolean;
  /** Itinerary entries, in order. An item with none shows only Planned or Completed. */
  entries: SampleEntry[];
};

// The four items in the Home and Item frames, in the same order as "ITEM 01 / 04" and so on.
// The frames show no Events itinerary entry, so none is invented here.
export const sampleItems: SampleItem[] = [
  {
    id: 'kyoto',
    category: 'Places',
    title: 'See Kyoto in spring',
    notes: 'Catch the blossoms before the crowds.',
    completed: false,
    entries: [
      { id: 'kyoto-1', category: 'Places', title: 'Philosopher’s Path', done: true },
      {
        id: 'kyoto-2',
        category: 'Dining',
        title: 'Nishiki Market',
        location: 'https://www.kyoto-nishiki.or.jp/',
        notes: 'Go hungry. Try the tamagoyaki.',
        done: false,
      },
      { id: 'kyoto-3', category: 'Attractions', title: 'Kiyomizu-dera', done: false },
    ],
  },
  {
    id: 'gardens',
    category: 'Attractions',
    title: 'Explore Gardens by the Bay',
    notes: 'Save sunset for the Supertree Grove.',
    completed: false,
    entries: [{ id: 'gardens-1', category: 'Attractions', title: 'Supertree Observatory', done: false }],
  },
  {
    id: 'desert',
    category: 'Events',
    title: 'Dance at a desert festival',
    notes: 'Find a sunset set and dance until the stars come out.',
    completed: false,
    entries: [],
  },
  {
    id: 'balloon',
    category: 'Experiences',
    title: 'Take a hot-air balloon ride',
    notes: 'Worth the 4 a.m. alarm. The sunrise was unreal.',
    completed: true,
    entries: [
      { id: 'balloon-1', category: 'Attractions', title: 'Sunrise balloon launch', done: true },
      { id: 'balloon-2', category: 'Places', title: 'Göreme viewpoint', done: true },
    ],
  },
];

// Which Home state the UI cards show. Change this constant to see the empty and loading frames.
export type HomeStatus = 'ready' | 'empty' | 'loading' | 'failed';
export const homeStatus = 'ready' as HomeStatus;

// The signed-in person on the Account frames. The Auth Logic card replaces it with the real session.
export const sampleAccount = { email: 'you@example.com' };
