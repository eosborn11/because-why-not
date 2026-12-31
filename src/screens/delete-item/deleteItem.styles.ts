import { StyleSheet } from 'react-native';

import { colors, radii, spacing, typography } from '@/constants';
import { withAlpha } from '@/utils/withAlpha';

export const styles = StyleSheet.create({
  under: { flex: 1 },
  // Figma: the night color at about 77% over the whole screen. The dialog sits 16px below the middle
  // of the frame (top padding of 32 moves the centre down by half of that).
  scrim: {
    ...StyleSheet.absoluteFill,
    backgroundColor: withAlpha(colors.night, 0.77),
    justifyContent: 'center',
    paddingHorizontal: spacing[6],
    paddingTop: spacing[8],
  },
  dialogWrap: { position: 'relative' },
  // Figma: the message starts 11.5px under the dialog.
  deleteError: { position: 'absolute', top: '100%', left: 0, right: 0, marginTop: 11.5 },
  dialog: {
    padding: spacing[5],
    gap: spacing[4],
    backgroundColor: colors.panel,
    borderWidth: 1,
    borderColor: colors.error,
    borderRadius: radii.sheet,
  },
  symbol: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.raised,
    borderWidth: 1,
    borderColor: colors.error,
    borderRadius: radii.tile,
  },
  copy: { gap: spacing[2] },
  eyebrow: { ...typography.tag, color: colors.error },
  title: { ...typography.h2, color: colors.ink },
  body: { ...typography.body, color: colors.muted },
  actions: { gap: spacing[2] },
});
