import type { Href } from 'expo-router';

// The Item and Add item routes are added by their own cards, so the typed routes are cast until then.
export const itemHref = (id: string) => `/item/${id}` as Href;
export const addItemHref = '/add-item' as Href;
export const accountHref = '/account' as Href;

export const copy = {
  tagline: 'EXCUSE?\nDO IT ANYWAY!',
  heroEyebrow: '01 / THE SOMEDAY FILE',
  heroTitle: 'Okay, what’s next?',
  heroMotto: 'Places to go. Things to do. Stories to tell.',
  heading: 'Mission Files',
  completedLabel: 'COMPLETED',
  linking: 'LINKING',
  hangTight: 'Hang tight, agent.',
} as const;

export const completedCountText = (done: number, total: number) => `${done} of ${total} completed`;
