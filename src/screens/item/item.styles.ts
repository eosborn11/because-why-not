import { StyleSheet } from 'react-native';

import { colors, radii, spacing, typography } from '@/constants';

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.night },
  content: { paddingHorizontal: spacing[6], paddingTop: spacing[2], paddingBottom: spacing[8], gap: spacing[3] },
  navRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing[2] },
  editButton: {
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[1],
    padding: spacing[2],
    backgroundColor: colors.panel,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radii.tile,
  },
  editLabel: { ...typography.small, color: colors.cyan },
  notes: {
    padding: spacing[3],
    gap: spacing[1],
    backgroundColor: colors.panel,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radii.tile,
  },
  notesHeading: { ...typography.tag, color: colors.quiet },
  notesBody: { ...typography.small, color: colors.ink },
});
