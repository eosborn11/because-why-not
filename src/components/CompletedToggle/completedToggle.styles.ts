import { StyleSheet } from 'react-native';

import { colors, radii, typography } from '@/constants';

export const styles = StyleSheet.create({
  row: {
    minHeight: 60,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: radii.input,
    backgroundColor: colors.panel,
    borderWidth: 1,
    borderColor: colors.line,
    alignSelf: 'stretch',
  },
  label: { flex: 1, ...typography.button, color: colors.ink },
  track: { width: 44, height: 24, borderRadius: radii.pill, padding: 4, justifyContent: 'center' },
  trackOff: { backgroundColor: colors.line, alignItems: 'flex-start' },
  trackOn: { alignItems: 'flex-end' },
  thumb: { width: 16, height: 16, borderRadius: 8 },
  thumbOff: { backgroundColor: colors.muted },
  thumbOn: { backgroundColor: colors.dark },
});
