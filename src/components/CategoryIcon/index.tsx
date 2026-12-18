import { categoryStyle, type Category, type CategorySurface } from '@/constants/categories';

import { categoryIcons } from './categoryIcon.functions';

type CategoryIconProps = {
  category: Exclude<Category, 'All'>;
  /** Events is orange on Home and item cards, pink inside an itinerary. */
  surface?: CategorySurface;
  size?: number;
  /** Override the icon color (for example, dark text on a gradient). */
  color?: string;
};

export default function CategoryIcon({ category, surface = 'item', size = 13, color }: CategoryIconProps) {
  const Icon = categoryIcons[category];
  const iconColor = color ?? categoryStyle(category, surface).accent;
  return <Icon size={size} color={iconColor} weight="bold" />;
}
