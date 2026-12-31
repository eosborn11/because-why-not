import { StyleSheet } from 'react-native';

import { colors, spacing, typography } from '@/constants';
import { withAlpha } from '@/utils/withAlpha';

// Figma's light cyan for the account button's icon and border. No theme token holds it yet.
export const accountColor = '#C9F7FF';

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.night },
  content: { paddingHorizontal: spacing[6], gap: spacing[3] },
  brandRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  // Figma: the two-line tagline sits right-aligned next to the 36px round account button.
  editionRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  tagline: { ...typography.micro, color: colors.cyan, textAlign: 'right' },
  accountButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: withAlpha(accountColor, 0.4),
    backgroundColor: withAlpha('#FFFFFF', 0.08),
  },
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
  offline: { position: 'absolute', left: spacing[6], right: spacing[6] },
  hangTight: { position: 'absolute', left: spacing[6], right: spacing[6], alignItems: 'center' },
  hangTightText: { ...typography.small, color: colors.muted, textAlign: 'center' },
});
