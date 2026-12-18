import { withAlpha } from '@/utils/withAlpha';

// expo-linear-gradient needs at least two colors, so this returns a typed pair.
export function getGradientColors(colorPair: readonly [string, string], alpha: number): [string, string] {
  if (alpha >= 1) return [colorPair[0], colorPair[1]];
  return [withAlpha(colorPair[0], alpha), withAlpha(colorPair[1], alpha)];
}
