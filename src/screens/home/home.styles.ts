import { StyleSheet } from 'react-native';

import { colors } from '@/constants/colors';
import { fontFamily } from '@/constants/fonts';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  display: {
    color: colors.ink,
    fontFamily: fontFamily.display,
    fontSize: 28,
  },
  body: {
    color: colors.muted,
    fontFamily: fontFamily.regular,
    fontSize: 16,
  },
  mono: {
    color: colors.quiet,
    fontFamily: fontFamily.mono,
    fontSize: 14,
  },
  devLink: {
    marginTop: 24,
    color: colors.cyan,
    fontFamily: fontFamily.mono,
    fontSize: 14,
  },
});
