import { useState } from 'react';
import { View, type LayoutChangeEvent } from 'react-native';
import Svg, { Defs, LinearGradient, RadialGradient, Rect, Stop } from 'react-native-svg';

import { colors, gradients, type GradientName } from '@/constants';

import { styles } from './heroBackground.styles';

type HeroBackgroundProps = {
  /** Gradient for the 1px border. */
  border: GradientName;
  borderOpacity: number;
  /** Color of the soft glow behind the artwork, and how strong it is (0 to 1). */
  glowColor: string;
  glowOpacity: number;
  /** Where the glow sits and how wide it is, as fractions of the card (from Figma). */
  glow: { x: number; y: number; radius: number };
  radius: number;
};

// The hero card's look: a raised-to-panel gradient, a radial neon glow, and a gradient border.
// React Native has no radial gradients, so all three are drawn together as one SVG that fills the card.
export default function HeroBackground({ border, borderOpacity, glowColor, glowOpacity, glow, radius }: HeroBackgroundProps) {
  const [size, setSize] = useState({ width: 0, height: 0 });
  const onLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    setSize({ width, height });
  };
  const [borderStart, borderEnd] = gradients[border];

  return (
    <View pointerEvents="none" style={styles.fill} onLayout={onLayout}>
      {size.width > 0 ? (
        <Svg width={size.width} height={size.height}>
          <Defs>
            <LinearGradient id="heroFill" x1="-0.07" y1="0.28" x2="0.85" y2="0.7">
              <Stop offset="0" stopColor={colors.raised} />
              <Stop offset="1" stopColor={colors.panel} />
            </LinearGradient>
            <RadialGradient id="heroGlow" cx={glow.x} cy={glow.y} r={glow.radius}>
              <Stop offset="0" stopColor={glowColor} stopOpacity={glowOpacity} />
              <Stop offset="1" stopColor={glowColor} stopOpacity={0} />
            </RadialGradient>
            <LinearGradient id="heroBorder" x1="-0.07" y1="0.28" x2="0.85" y2="0.7">
              <Stop offset="0" stopColor={borderStart} />
              <Stop offset="1" stopColor={borderEnd} />
            </LinearGradient>
          </Defs>
          <Rect width={size.width} height={size.height} rx={radius} fill="url(#heroFill)" />
          <Rect width={size.width} height={size.height} rx={radius} fill="url(#heroGlow)" />
          <Rect
            x={0.5}
            y={0.5}
            width={size.width - 1}
            height={size.height - 1}
            rx={radius - 0.5}
            fill="none"
            stroke="url(#heroBorder)"
            strokeOpacity={borderOpacity}
            strokeWidth={1}
          />
        </Svg>
      ) : null}
    </View>
  );
}
