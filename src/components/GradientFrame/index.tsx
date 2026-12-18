import type { ReactNode } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';

import Gradient from '@/components/Gradient';
import type { GradientName } from '@/constants';

import { styles } from './gradientFrame.styles';

type GradientFrameProps = {
  /** Gradient used for the 1px border. */
  border: GradientName;
  /** Border strength, 0 to 1. The design uses 0.38 for soft borders. */
  borderAlpha?: number;
  /** Flat fill color inside the frame. */
  fill?: string;
  /** Gradient fill inside the frame (used instead of fill). */
  fillGradient?: GradientName;
  radius: number;
  /** Optional glow (one of the entries from constants/shadows). */
  glow?: ViewStyle;
  style?: StyleProp<ViewStyle>;
  innerStyle?: StyleProp<ViewStyle>;
  children?: ReactNode;
};

// React Native cannot draw gradient borders, so this draws one by putting the content
// inside a gradient that is 1px bigger on every side.
export default function GradientFrame({
  border,
  borderAlpha = 0.38,
  fill,
  fillGradient,
  radius,
  glow,
  style,
  innerStyle,
  children,
}: GradientFrameProps) {
  const inner = [styles.inner, { borderRadius: radius - 1 }, innerStyle];
  return (
    <View style={[glow, { borderRadius: radius, backgroundColor: fill }, style]}>
      <Gradient name={border} alpha={borderAlpha} style={[styles.border, { borderRadius: radius }]}>
        {fillGradient ? (
          <Gradient name={fillGradient} style={inner}>
            {children}
          </Gradient>
        ) : (
          <View style={[inner, { backgroundColor: fill }]}>{children}</View>
        )}
      </Gradient>
    </View>
  );
}
