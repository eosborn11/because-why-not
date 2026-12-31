import type { Href } from 'expo-router';

// The Item and Add item routes are added by their own cards, so the typed routes are cast until then.
export const itemHref = (id: string) => `/item/${id}` as Href;
export const addItemHref = '/add-item' as Href;
export const accountHref = '/account' as Href;

// Figma: the offline message floats 97px above the safe area, just over the Add item button.
export const OFFLINE_ABOVE_BOTTOM = 97;

export const copy = {
  tagline: 'EXCUSE?\nDO IT ANYWAY!',
  heroEyebrow: '01 / THE SOMEDAY FILE',
  heroTitle: 'Okay, what’s next?',
  heroMotto: 'Places to go. Things to do. Stories to tell.',
  heading: 'Mission Files',
  completedLabel: 'COMPLETED',
  linking: 'LINKING',
  hangTight: 'Hang tight, agent.',
  loadFailedTitle: "Couldn't load your missions.",
  loadFailedDescription: 'Check your connection and try again.',
  retry: 'Try again',
  offline: "You're offline. Changes can't be saved right now.",
} as const;

export const completedCountText = (done: number, total: number) => `${done} of ${total} completed`;
