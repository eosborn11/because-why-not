import { StyleSheet } from 'react-native';

import { colors, spacing, typography } from '@/constants';

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.night },
  keyboard: { flex: 1 },
  body: { flex: 1 },
  bodyContent: { paddingHorizontal: spacing[6], paddingTop: spacing[2], paddingBottom: spacing[4], gap: spacing[4] },
  heading: { gap: spacing[2] },
  eyebrow: { ...typography.tag, color: colors.orange },
  title: { ...typography.title, color: colors.ink },
  subtitle: { ...typography.body, color: colors.muted },
  fields: { gap: spacing[4] },
  typeBlock: { gap: spacing[2] },
  typeLabel: { ...typography.tag, color: colors.muted },
  // Figma puts the chips in two fixed rows of two (not a wrapping row).
  chips: { gap: spacing[2] },
  chipsRow: { flexDirection: 'row', gap: spacing[2] },
  actions: { paddingHorizontal: spacing[6], paddingVertical: spacing[2], gap: spacing[2] },
});
