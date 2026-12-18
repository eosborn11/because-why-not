import { Plus } from 'phosphor-react-native';
import { Pressable, Text } from 'react-native';

import Gradient from '@/components/Gradient';
import { accentGradient, colors, radii, type AccentColor } from '@/constants';
import { glowFor } from '@/utils/glowFor';

import { styles } from './floatingAddButton.styles';

type FloatingAddButtonProps = {
  label?: string;
  color?: AccentColor;
  onPress?: () => void;
};

export default function FloatingAddButton({ label = 'Add item', color = 'green', onPress }: FloatingAddButtonProps) {
  const gradient = accentGradient[color];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={[glowFor(gradient, 'floating'), { borderRadius: radii.card }]}
    >
      <Gradient name={gradient} style={styles.surface}>
        <Plus size={21} color={colors.dark} weight="bold" />
        <Text style={styles.label}>{label}</Text>
      </Gradient>
    </Pressable>
  );
}
