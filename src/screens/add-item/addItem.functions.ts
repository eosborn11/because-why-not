import type { ItemCategory } from '@/constants/categories';

// Copy from the Figma frames "07 Add item" and "08 Add item / Validation".
export const copy = {
  backLabel: 'THE SOMEDAY FILE',
  eyebrow: '01 / BUCKET LIST ITEM',
  title: 'Add an item',
  subtitle: 'If it makes you say “why not?”, it belongs here.',
  nameLabel: 'MISSION NAME *',
  namePlaceholder: 'Mission Name?',
  nameError: 'Every mission needs a name.',
  typeLabel: 'MISSION TYPE *',
  notesLabel: 'NOTES · OPTIONAL',
  notesPlaceholder: 'What’s the story behind this one?',
  submit: 'Add to my list',
  saveFailed: "Couldn't save your mission. Your changes are still here. Try again.",
} as const;

// The frames lay the Mission Type chips out in two rows of two.
export const chipRows: ItemCategory[][] = [['Places', 'Attractions'], ['Events', 'Experiences']];
