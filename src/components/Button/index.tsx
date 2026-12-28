import { Pressable, Text, View } from 'react-native';

import Gradient from '@/components/Gradient';
import GradientFrame from '@/components/GradientFrame';
import { accentGradient, colors, radii, type AccentColor } from '@/constants';
import { glowFor } from '@/utils/glowFor';

import { ButtonIcon, labelColor, type ButtonKind } from './button.functions';
import { styles } from './button.styles';

type ButtonProps = {
  label: string;
  onPress?: () => void;
  kind?: ButtonKind;
  /** Gradient color for primary, secondary and text buttons. Danger buttons are always red. */
  color?: AccentColor;
  disabled?: boolean;
  /** Stretch to the full width of the parent (default). Text buttons size to their content. */
  fullWidth?: boolean;
  /** Show the icon that goes with the kind (default). A few Figma buttons, like "Keep item", have none. */
  showIcon?: boolean;
};

export default function Button({ label, onPress, kind = 'primary', color = 'green', disabled = false, fullWidth, showIcon = true }: ButtonProps) {
  const stretch = fullWidth ?? kind !== 'text';
  const gradient = accentGradient[color];
  const textColor = labelColor(kind, color);
  const content = (
    <View style={styles.content}>
      <Text style={[styles.label, { color: textColor }]}>{label}</Text>
      {showIcon ? <ButtonIcon kind={kind} color={textColor} /> : null}
    </View>
  );

  let body;
  if (kind === 'primary') {
    body = (
      <View style={[!disabled && glowFor(gradient, 'button'), { borderRadius: radii.input }]}>
        <Gradient name={gradient} style={[styles.surface, { borderRadius: radii.input }]}>
          {content}
        </Gradient>
      </View>
    );
  } else if (kind === 'secondary') {
    body = (
      <GradientFrame border={gradient} borderAlpha={1} radius={radii.input} fill={colors.panel} innerStyle={[styles.surface, styles.surfaceFramed]}>
        {content}
      </GradientFrame>
    );
  } else if (kind === 'danger') {
    body = (
      <View style={[styles.surface, styles.dangerBorder, { borderRadius: radii.input }]}>{content}</View>
    );
  } else {
    body = <View style={styles.surface}>{content}</View>;
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={[stretch ? styles.stretch : styles.hug, disabled && styles.disabled]}
    >
      {body}
    </Pressable>
  );
}
