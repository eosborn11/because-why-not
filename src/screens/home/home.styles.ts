import { StyleSheet } from 'react-native';

import { colors, spacing, typography } from '@/constants';

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.night },
  content: { paddingHorizontal: spacing[6], gap: spacing[3] },
  brandRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  tagline: { ...typography.micro, color: colors.cyan },
  headingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headingLeft: { flexDirection: 'row', alignItems: 'center', gap: spacing[2] },
  heading: { ...typography.h3, color: colors.ink },
  headingRight: { flexDirection: 'row', alignItems: 'center', gap: spacing[2] },
  countLink: { flexDirection: 'row', alignItems: 'center', gap: spacing[1] },
  countText: { ...typography.micro, color: colors.quiet },
  chipsRow: { flexDirection: 'row', gap: spacing[1] },
  list: { gap: spacing[2] },
  completedLabel: { ...typography.micro, color: colors.quiet, marginTop: spacing[3] },
  floating: { position: 'absolute', right: spacing[6] },
  hangTight: { position: 'absolute', left: spacing[6], right: spacing[6], alignItems: 'center' },
  hangTightText: { ...typography.small, color: colors.muted, textAlign: 'center' },
});
