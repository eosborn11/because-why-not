import type { ViewStyle } from 'react-native';

import { gradients, type GradientName } from '@/constants';

// How strong each glow is in the Figma design (shadow opacity and React Native shadow radius, which is half of Figma's blur).
const strengths = {
  soft: { shadowOpacity: 0.17, shadowRadius: 12, elevation: 2 }, // selected chip
  button: { shadowOpacity: 0.26, shadowRadius: 11, elevation: 5 }, // primary button
  floating: { shadowOpacity: 0.34, shadowRadius: 12, elevation: 6 }, // floating add button
} as const;

// Glow behind a surface, in the gradient's first color unless a color is given
// (a selected Events chip on Home glows orange although its gradient starts hot pink).
export function glowFor(gradient: GradientName, strength: keyof typeof strengths = 'soft', color?: string): ViewStyle {
  return {
    shadowColor: color ?? gradients[gradient][0],
    shadowOffset: { width: 0, height: strength === 'soft' ? 0 : 4 },
    ...strengths[strength],
  };
}
