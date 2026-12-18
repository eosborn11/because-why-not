import type { Href } from 'expo-router';

import type { ItemCategory } from '@/constants';
import type { HeroColor } from '@/components/HeroCard/heroCard.functions';

// The Edit item route is added by the Edit item card, so the typed route is cast until then.
export const editItemHref = (id: string) => `/edit-item/${id}` as Href;

export const copy = {
  edit: 'Edit',
  progressLabel: 'ITINERARY PROGRESS',
  notesHeading: 'FIELD NOTES',
  plannedStatus: 'ON THE LIST',
  plannedMotto: 'BECAUSE WHY NOT?',
  completedStatus: '✦  COMPLETED',
  completedMotto: 'YOU DID THE THING.',
} as const;

const pad = (value: number) => String(value).padStart(2, '0');

// "ITEM 01 / 04": index is the item's place in the list, starting at 0.
export const itemPositionLabel = (index: number, total: number) => `ITEM ${pad(index + 1)} / ${pad(total)}`;

// Planned hero cards take the category color. (Completed ones are always green, which HeroCard handles.)
const heroColors: Record<ItemCategory, HeroColor> = {
  Places: 'cyan',
  Attractions: 'green',
  Events: 'orange',
  Experiences: 'pink',
};
export const heroColorFor = (category: ItemCategory): HeroColor => heroColors[category];

// Figma breaks the title into two lines by hand. This breaks it at the word boundary nearest the
// middle, which gives the same lines for all four sample items.
export function splitTitle(title: string): [string, string] {
  const words = title.split(' ');
  if (words.length < 2) return [title, ''];
  let best = 1;
  let bestGap = Infinity;
  for (let cut = 1; cut < words.length; cut++) {
    const gap = Math.abs(words.slice(0, cut).join(' ').length - title.length / 2);
    if (gap < bestGap) {
      best = cut;
      bestGap = gap;
    }
  }
  return [words.slice(0, best).join(' '), words.slice(best).join(' ')];
}
