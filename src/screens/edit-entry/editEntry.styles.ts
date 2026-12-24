import { StyleSheet } from 'react-native';

import { colors, radii, spacing, typography } from '@/constants';

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.night },
  keyboard: { flex: 1 },
  body: { flex: 1 },
  bodyContent: { paddingHorizontal: spacing[6], paddingTop: spacing[2], paddingBottom: spacing[4], gap: spacing[4] },
  heading: { gap: spacing[2] },
  eyebrow: { ...typography.tag, color: colors.cyan },
  title: { ...typography.title, color: colors.ink },
  subtitle: { ...typography.body, color: colors.muted },
  parent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[2],
    padding: spacing[3],
    borderRadius: radii.tile,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.raised,
  },
  parentLabel: { ...typography.micro, color: colors.cyan },
  parentTitle: { ...typography.small, color: colors.ink, flex: 1 },
  fields: { gap: spacing[3] },
  categoryBlock: { gap: spacing[2] },
  categoryLabel: { ...typography.tag, color: colors.muted },
  // Figma puts the chips in two fixed rows: three, then Events on its own (not a wrapping row).
  chips: { gap: spacing[2] },
  chipsRow: { flexDirection: 'row', gap: spacing[2] },
  actions: { paddingHorizontal: spacing[6], paddingVertical: spacing[2] },
});
