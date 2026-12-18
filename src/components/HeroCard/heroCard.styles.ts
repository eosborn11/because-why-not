import { StyleSheet } from 'react-native';

import { colors, radii, typography } from '@/constants';

export const styles = StyleSheet.create({
  // The outer view carries the glow (shadows are cut off by overflow: hidden); the inner one clips the artwork.
  shell: { borderRadius: radii.pill },
  clip: { borderRadius: radii.pill, overflow: 'hidden', padding: 16 },
  art: { position: 'absolute' },
  statusRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  eyebrow: { ...typography.tag, color: colors.orange },
  tag: { ...typography.tag },
  title: { ...typography.title, color: colors.ink },
  titleItem: { maxWidth: 238 },
  titleAccent: { ...typography.title },
  homeMotto: { ...typography.body, color: colors.cyan },
  passportMotto: { ...typography.micro, color: colors.cyan },
});
