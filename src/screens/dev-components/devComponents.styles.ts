import { StyleSheet } from 'react-native';

import { colors, typography } from '@/constants';

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.night },
  content: { padding: 24, paddingTop: 64, gap: 32 },
  section: { gap: 12 },
  sectionTitle: { ...typography.tag, color: colors.quiet },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
});
