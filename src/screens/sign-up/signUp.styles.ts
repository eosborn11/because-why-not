import { StyleSheet } from 'react-native';

import { colors, spacing, typography } from '@/constants';

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.night },
  keyboard: { flex: 1 },
  body: { flex: 1 },
  bodyContent: { paddingHorizontal: spacing[6], paddingTop: spacing[2], gap: spacing[5] },
  heading: { gap: spacing[1] },
  title: { ...typography.h2, color: colors.ink },
  subtitle: { ...typography.body, color: colors.muted },
  fields: { gap: spacing[3] },
  // Figma lays the text button out in a fixed 180px box with the label centered.
  textButton: { width: 180 },
  actions: { paddingHorizontal: spacing[6], paddingVertical: spacing[2], gap: spacing[2] },
  signInRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing[1] },
  signInPrompt: { ...typography.small, color: colors.muted },
});
