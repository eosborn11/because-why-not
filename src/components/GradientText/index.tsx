import { View } from 'react-native';
import Svg, { Defs, LinearGradient, Stop, Text as SvgText } from 'react-native-svg';

import { gradients, typography, type GradientName } from '@/constants';

type GradientTextProps = {
  children: string;
  gradient: GradientName;
  /** Which type style to draw the text in. Only the large title style is needed so far. */
  variant?: 'title';
};

// One line of text filled with a gradient (a plain Text cannot do that). It is drawn with react-native-svg,
// which is already in the project. The text is a plain string drawn as a text element, never parsed as SVG.
export default function GradientText({ children, gradient, variant = 'title' }: GradientTextProps) {
  const type = typography[variant];
  const [from, to] = gradients[gradient];
  // One id per gradient, so two different gradients on one screen never share a definition.
  const id = `gradientText-${gradient}`;
  return (
    <View accessible accessibilityRole="text" accessibilityLabel={children}>
      <Svg width="100%" height={type.lineHeight}>
        <Defs>
          {/* Figma runs this fill at about 135 degrees across the text. */}
          <LinearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor={from} />
            <Stop offset="1" stopColor={to} />
          </LinearGradient>
        </Defs>
        <SvgText
          x={0}
          y={type.fontSize * 0.85}
          fill={`url(#${id})`}
          fontFamily={type.fontFamily}
          fontSize={type.fontSize}
          letterSpacing={type.letterSpacing}
        >
          {children}
        </SvgText>
      </Svg>
    </View>
  );
}
