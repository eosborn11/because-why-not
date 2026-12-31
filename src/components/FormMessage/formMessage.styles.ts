import { StyleSheet } from 'react-native';

import { colors, radii, typography } from '@/constants';
import { withAlpha } from '@/utils/withAlpha';

export type FormMessageTone = 'error' | 'warning';

export const styles = StyleSheet.create({
  box: {
    alignSelf: 'stretch',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: radii.tile,
    borderWidth: 1,
  },
  text: { ...typography.small },
});

// Figma: 12% tint with a 60% border. The warning box floats over lists, so its fill is opaque:
// 12% orange already mixed into the panel color (the tint alone would show the list through it).
// A red box that floats over other content (Delete failed, Toggle failed) is solid too: the same 12% red
// mixed into the dark base the frames draw under it.
export const floatingErrorBox = StyleSheet.create({
  box: { backgroundColor: 'rgb(50, 29, 50)' },
}).box;

export const toneStyles = {
  error: StyleSheet.create({
    box: { backgroundColor: withAlpha(colors.error, 0.12), borderColor: withAlpha(colors.error, 0.6) },
    text: { color: colors.error },
  }),
  warning: StyleSheet.create({
    box: { backgroundColor: 'rgb(51, 33, 40)', borderColor: withAlpha(colors.orange, 0.6) },
    text: { color: colors.orange },
  }),
};
