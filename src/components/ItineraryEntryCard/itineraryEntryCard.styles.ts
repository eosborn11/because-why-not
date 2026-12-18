import { StyleSheet } from 'react-native';

import { colors, typography } from '@/constants';

export const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, minHeight: 62 },
  main: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12 },
  tileWrap: { width: 32, height: 32 },
  tileFrame: { width: 32, height: 32 },
  tile: { width: 30, height: 30, alignItems: 'center', justifyContent: 'center' },
  badge: {
    position: 'absolute',
    right: -1,
    bottom: -1,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: colors.lime,
    alignItems: 'center',
    justifyContent: 'center',
  },
  labels: { flex: 1, gap: 4 },
  title: { ...typography.card, color: colors.ink },
  metadata: { ...typography.micro },
});
