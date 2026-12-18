import { StyleSheet } from 'react-native';

import { colors, typography } from '@/constants';

export const styles = StyleSheet.create({
  stretch: { alignSelf: 'stretch' },
  hug: { alignSelf: 'flex-start' },
  disabled: { opacity: 0.45 },
  surface: { minHeight: 52, padding: 12, alignItems: 'center', justifyContent: 'center' },
  dangerBorder: { backgroundColor: colors.panel, borderWidth: 1, borderColor: colors.error },
  content: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  label: { ...typography.button },
});
