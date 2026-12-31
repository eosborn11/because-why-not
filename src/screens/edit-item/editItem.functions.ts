import type { ItemCategory } from '@/constants/categories';

// Copy from the Figma frame "09 Edit item".
export const copy = {
  backLabel: 'THE SOMEDAY FILE',
  eyebrow: '01 / BUCKET LIST ITEM',
  title: 'Edit item',
  subtitle: 'Plans change. That’s part of the fun.',
  nameLabel: 'MISSION NAME *',
  namePlaceholder: 'Mission Name?',
  typeLabel: 'MISSION TYPE *',
  notesLabel: 'NOTES · OPTIONAL',
  notesPlaceholder: 'What’s the story behind this one?',
  submit: 'Save changes',
  abort: 'Abort Mission',
  saveFailed: "Couldn't save your mission. Your changes are still here. Try again.",
} as const;

// The frame lays the Mission Type chips out in two rows of two.
export const chipRows: ItemCategory[][] = [['Places', 'Attractions'], ['Events', 'Experiences']];
