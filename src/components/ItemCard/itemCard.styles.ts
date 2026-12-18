import { StyleSheet } from 'react-native';

import { colors, radii, typography } from '@/constants';

export const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, minHeight: 70 },
  tileFrame: { width: 44, height: 44 },
  tile: { width: 42, height: 42, alignItems: 'center', justifyContent: 'center' },
  labels: { flex: 1, gap: 4 },
  title: { ...typography.card, color: colors.ink },
  metadata: { ...typography.micro },
  progress: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  track: { flex: 1, height: 4, borderRadius: radii.progress, backgroundColor: colors.line },
  fill: { height: 4, borderRadius: radii.progress },
  count: { ...typography.micro, color: colors.lime, minWidth: 31, textAlign: 'right' },
});
