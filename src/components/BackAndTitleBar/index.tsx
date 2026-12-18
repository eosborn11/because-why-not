import { ArrowLeft } from 'phosphor-react-native';
import { Pressable, Text, View } from 'react-native';

import { colors } from '@/constants';

import { styles } from './backAndTitleBar.styles';

type BackAndTitleBarProps = {
  label: string;
  onBack: () => void;
  /** Label color. Cyan for most screens, orange on Add and Edit item. */
  color?: 'cyan' | 'orange';
};

export default function BackAndTitleBar({ label, onBack, color = 'cyan' }: BackAndTitleBarProps) {
  return (
    <View style={styles.row}>
      <Pressable accessibilityRole="button" accessibilityLabel="Go back" onPress={onBack} style={styles.back}>
        <ArrowLeft size={20} color={colors.ink} weight="bold" />
      </Pressable>
      <Text style={[styles.label, { color: colors[color] }]}>{label}</Text>
    </View>
  );
}
