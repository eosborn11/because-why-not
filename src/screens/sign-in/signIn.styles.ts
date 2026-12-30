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
  // The network failure frame packs the message closer to the fields.
  fieldsTight: { gap: 6 },
  // Figma lays the text buttons out in a fixed 180px box with the label centered.
  textButton: { width: 180 },
  loading: { opacity: 0.6 },
  actions: { paddingHorizontal: spacing[6], paddingVertical: spacing[2], gap: spacing[2] },
  signUpRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing[1] },
  signUpPrompt: { ...typography.small, color: colors.muted },
});
