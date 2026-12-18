import { colors } from './colors';
import type { GradientName } from './gradients';

// Item categories (shown on Home) and itinerary categories (shown inside an item).
export const itemCategories = ['Places', 'Attractions', 'Events', 'Experiences'] as const;
export const itineraryCategories = ['Places', 'Attractions', 'Dining', 'Events'] as const;

export type ItemCategory = (typeof itemCategories)[number];
export type ItineraryCategory = (typeof itineraryCategories)[number];
export type Category = ItemCategory | ItineraryCategory | 'All';

// Where a category is drawn. Events looks different in the two places in the Figma design.
export type CategorySurface = 'item' | 'itinerary';

export type CategoryStyle = {
  /** Outline and selected fill. */
  gradient: GradientName;
  /** Icon, metadata text and tile tint. */
  accent: string;
};

const shared: Record<Exclude<Category, 'Events'>, CategoryStyle> = {
  All: { gradient: 'filterChip', accent: colors.cyan },
  Places: { gradient: 'glacier', accent: colors.cyan },
  Attractions: { gradient: 'voltage', accent: colors.lime },
  Experiences: { gradient: 'afterglow', accent: colors.pink },
  Dining: { gradient: 'heatwave', accent: colors.orange },
};

// Events on Home and item cards: hot pink to orange, with an orange icon.
// Events inside an itinerary: pink to violet, with a pink icon.
const events: Record<CategorySurface, CategoryStyle> = {
  item: { gradient: 'heatwaveFlip', accent: colors.orange },
  itinerary: { gradient: 'afterglow', accent: colors.pink },
};

export function categoryStyle(category: Category, surface: CategorySurface): CategoryStyle {
  return category === 'Events' ? events[surface] : shared[category];
}
