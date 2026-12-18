import { StyleSheet } from 'react-native';

import { colors, radii } from '@/constants';

export const styles = StyleSheet.create({
  card: {
    minHeight: 72,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: radii.button,
    backgroundColor: colors.panel,
    borderWidth: 1,
    borderColor: colors.line,
    alignSelf: 'stretch',
  },
  icon: { width: 40, height: 40, borderRadius: 6 },
  text: { gap: 8 },
  title: { width: 152, height: 12, borderRadius: 6 },
  metadata: { width: 92, height: 8, borderRadius: 6 },
});
