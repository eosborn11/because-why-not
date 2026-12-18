import { CookingPot, Detective, FilmSlate, MapPinArea, ShootingStar, type Icon } from 'phosphor-react-native';

import type { Category } from '@/constants/categories';

export const categoryIcons: Record<Exclude<Category, 'All'>, Icon> = {
  Places: MapPinArea,
  Attractions: FilmSlate,
  Events: Detective,
  Experiences: ShootingStar,
  Dining: CookingPot,
};
