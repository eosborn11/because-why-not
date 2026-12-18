import { colors } from './colors';

// Neon glows. They work on iOS (shadow*). On Android they fall back to elevation only.
export const shadows = {
  glowSoft: { shadowColor: colors.violet, shadowOpacity: 0.17, shadowRadius: 8, shadowOffset: { width: 0, height: 0 }, elevation: 2 },
  glowProgress: { shadowColor: colors.lime, shadowOpacity: 0.42, shadowRadius: 8, shadowOffset: { width: 0, height: 0 }, elevation: 2 },
  glowCompleted: { shadowColor: colors.lime, shadowOpacity: 0.2, shadowRadius: 16, shadowOffset: { width: 0, height: 0 }, elevation: 3 },
} as const;
