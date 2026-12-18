import { StyleSheet } from 'react-native';

import { colors, typography } from '@/constants';

export const styles = StyleSheet.create({
  frame: { alignSelf: 'stretch' },
  surface: { padding: 20, gap: 12, alignItems: 'center' },
  art: { width: 75, height: 75 },
  title: { ...typography.h3, color: colors.ink, textAlign: 'center' },
  description: { ...typography.body, color: colors.muted, textAlign: 'center' },
});
