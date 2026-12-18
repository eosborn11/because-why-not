import { LinearGradient } from 'expo-linear-gradient';
import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

import { gradientDirection, gradients, type GradientName } from '@/constants';

import { getGradientColors } from './gradient.functions';

type GradientProps = {
  name: GradientName;
  /** 0 to 1. Lower values give the soft tinted look used for borders and icon tiles. */
  alpha?: number;
  style?: StyleProp<ViewStyle>;
  children?: ReactNode;
};

// The one place gradients are drawn, so every gradient uses the same angle.
export default function Gradient({ name, alpha = 1, style, children }: GradientProps) {
  return (
    <LinearGradient
      colors={getGradientColors(gradients[name], alpha)}
      start={gradientDirection.start}
      end={gradientDirection.end}
      style={style}
    >
      {children}
    </LinearGradient>
  );
}
