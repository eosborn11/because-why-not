import type { ItineraryCategory } from '@/constants/categories';

// Copy from the Figma frame "15 Edit itinerary entry".
export const copy = {
  backLabel: 'ITEM / ITINERARY',
  eyebrow: '02 / PLAN A STOP',
  title: 'Edit itinerary entry',
  subtitle: 'Fine-tune this stop before you go.',
  parentLabel: 'ITINERARY FOR',
  titleLabel: 'TITLE *',
  titlePlaceholder: 'Name this stop',
  categoryLabel: 'ITINERARY CATEGORY *',
  locationLabel: 'LOCATION OR LINK · OPTIONAL',
  locationPlaceholder: 'Address or https://…',
  notesLabel: 'NOTES · OPTIONAL',
  notesPlaceholder: 'Timing, tickets, or a little reminder…',
  submit: 'Save changes',
  // The only save-failed text in Figma (frame 33) is worded for missions; reused here until the copy rewrite.
  saveFailed: "Couldn't save your mission. Your changes are still here. Try again.",
} as const;

// The frame lays the category chips out in two rows: three, then Events on its own.
export const chipRows: ItineraryCategory[][] = [['Places', 'Attractions', 'Dining'], ['Events']];
