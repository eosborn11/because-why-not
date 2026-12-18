import { StyleSheet } from 'react-native';

import { colors, typography } from '@/constants';

export const styles = StyleSheet.create({
  pressable: { alignSelf: 'flex-start' },
  chip: { height: 36, paddingHorizontal: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4 },
  label: { ...typography.small, color: colors.ink },
  labelSelected: { color: colors.dark },
});
