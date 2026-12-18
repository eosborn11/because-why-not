import { StyleSheet } from 'react-native';

import { colors, typography } from '@/constants';

export const styles = StyleSheet.create({
  stretch: { alignSelf: 'stretch' },
  hug: { alignSelf: 'flex-start' },
  disabled: { opacity: 0.45 },
  surface: { minHeight: 52, padding: 12, alignItems: 'center', justifyContent: 'center' },
  // Inside a GradientFrame the 1px border adds 2px, so the secondary button stays 52 tall.
  surfaceFramed: { minHeight: 50 },
  dangerBorder: { backgroundColor: colors.panel, borderWidth: 1, borderColor: colors.error },
  content: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  label: { ...typography.button },
});
