import { StyleSheet } from 'react-native';

import { colors, radii, typography } from '@/constants';

export const styles = StyleSheet.create({
  field: { gap: 8, alignSelf: 'stretch' },
  label: { ...typography.tag, color: colors.muted },
  surface: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 12,
    borderRadius: radii.tile,
    backgroundColor: colors.panel,
    borderWidth: 1,
    borderColor: colors.line,
  },
  multiline: { minHeight: 88, alignItems: 'flex-start' },
  surfaceError: { borderColor: colors.error },
  value: { flex: 1, ...typography.body, color: colors.ink, padding: 0 },
  valueMultiline: { alignSelf: 'stretch', textAlignVertical: 'top' },
  error: { ...typography.small, color: colors.error },
});
