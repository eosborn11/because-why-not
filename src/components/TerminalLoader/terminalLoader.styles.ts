import { StyleSheet } from 'react-native';

import { colors, typography } from '@/constants';

// Measurements from the Figma "Terminal" frame: 1.5px border, radius 16, padding 18, gap 10.
export const styles = StyleSheet.create({
  border: { alignSelf: 'stretch', borderRadius: 16, padding: 1.5 },
  surface: {
    backgroundColor: colors.terminal,
    borderRadius: 14.5,
    padding: 18,
    gap: 10,
  },
  line: { ...typography.terminal },
  ok: { color: colors.lime },
  busy: { color: colors.cyan },
  spacer: { height: 37 },
  track: { height: 6, borderRadius: 3, backgroundColor: colors.line, overflow: 'hidden' },
  fill: { height: 6 },
});
