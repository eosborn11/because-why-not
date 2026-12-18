import { StyleSheet } from 'react-native';

import { colors, typography } from '@/constants';

export const styles = StyleSheet.create({
  row: { height: 44, flexDirection: 'row', alignItems: 'center', gap: 12 },
  back: {
    width: 44,
    height: 44,
    borderRadius: 13,
    backgroundColor: colors.panel,
    borderWidth: 1,
    borderColor: colors.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: { ...typography.tag },
});
