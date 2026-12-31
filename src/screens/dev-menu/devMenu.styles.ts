import { StyleSheet } from 'react-native';

import { colors, radii, spacing, typography } from '@/constants';

export const styles = StyleSheet.create({
  pill: {
    position: 'absolute',
    left: spacing[4],
    paddingHorizontal: spacing[3],
    paddingVertical: spacing[1],
    borderRadius: radii.pill,
    backgroundColor: colors.panel,
    borderWidth: 1,
    borderColor: colors.line,
    opacity: 0.85,
  },
  pillLabel: { ...typography.tag, color: colors.cyan },
  backdrop: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0, 0, 0, 0.55)' },
  sheet: {
    backgroundColor: colors.panel,
    borderTopLeftRadius: radii.sheet,
    borderTopRightRadius: radii.sheet,
    padding: spacing[6],
    gap: spacing[2],
  },
  list: { gap: spacing[2] },
  heading: { ...typography.tag, color: colors.quiet, marginBottom: spacing[1] },
  row: {
    paddingVertical: spacing[3],
    paddingHorizontal: spacing[4],
    borderRadius: radii.tile,
    backgroundColor: colors.raised,
  },
  rowLabel: { ...typography.button, color: colors.ink },
});
