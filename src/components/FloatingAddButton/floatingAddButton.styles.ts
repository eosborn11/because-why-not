import { StyleSheet } from 'react-native';

import { colors, radii, typography } from '@/constants';

export const styles = StyleSheet.create({
  surface: {
    height: 56,
    paddingHorizontal: 16,
    borderRadius: radii.card,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  label: { ...typography.button, color: colors.dark },
});
