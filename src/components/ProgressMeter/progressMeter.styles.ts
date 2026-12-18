import { StyleSheet } from 'react-native';

import { colors, radii, typography } from '@/constants';

export const styles = StyleSheet.create({
  meter: { gap: 8, alignSelf: 'stretch' },
  labels: { flexDirection: 'row', justifyContent: 'space-between' },
  label: { ...typography.tag, color: colors.muted },
  count: { ...typography.tag, color: colors.muted },
  countActive: { color: colors.lime },
  track: { height: 4, borderRadius: radii.progress, backgroundColor: colors.line },
  fill: { height: 4, borderRadius: radii.progress },
});
