import { StyleSheet } from 'react-native';

import { colors, radii, spacing, typography } from '@/constants';

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.night },
  body: { flex: 1 },
  bodyContent: { paddingHorizontal: spacing[6], paddingTop: spacing[2], paddingBottom: spacing[4], gap: spacing[4] },
  heading: { gap: spacing[2] },
  eyebrow: { ...typography.tag, color: colors.orange },
  title: { ...typography.title, color: colors.ink },
  subtitle: { ...typography.body, color: colors.muted },
  signedIn: {
    gap: spacing[1],
    padding: spacing[3],
    backgroundColor: colors.panel,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radii.tile,
  },
  signedInLabel: { ...typography.tag, color: colors.quiet },
  email: { ...typography.small, color: colors.ink },
  actions: { paddingHorizontal: spacing[6], paddingVertical: spacing[2], gap: spacing[2] },
});
