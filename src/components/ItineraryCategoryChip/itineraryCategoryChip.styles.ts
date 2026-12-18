import { StyleSheet } from 'react-native';

import { colors, typography } from '@/constants';

const chipBase = { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4 } as const;

export const styles = StyleSheet.create({
  pressable: { alignSelf: 'flex-start' },
  chip: { ...chipBase, height: 30, paddingHorizontal: 8 },
  // Inside a GradientFrame, whose 1px border adds 2px each way, so both states end up the same size.
  chipFramed: { ...chipBase, height: 28, paddingHorizontal: 7 },
  label: { ...typography.micro, color: colors.ink },
  labelSelected: { color: colors.dark },
});
