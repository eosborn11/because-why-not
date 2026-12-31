import { StyleSheet } from 'react-native';

import { colors, radii, spacing, typography } from '@/constants';

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.night },
  scroll: { flex: 1 },
  content: { paddingHorizontal: spacing[6], paddingTop: spacing[2], paddingBottom: spacing[8], gap: spacing[3] },
  navRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing[2] },
  editButton: {
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[1],
    padding: spacing[2],
    backgroundColor: colors.panel,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radii.tile,
  },
  editLabel: { ...typography.small, color: colors.cyan },
  notes: {
    padding: spacing[3],
    gap: spacing[1],
    backgroundColor: colors.panel,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radii.tile,
  },
  notesHeading: { ...typography.tag, color: colors.quiet },
  notesBody: { ...typography.small, color: colors.ink },
  itinerary: { gap: spacing[2] },
  itineraryHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  itineraryHeading: { ...typography.h3, color: colors.ink },
  stopCount: { ...typography.tag, color: colors.cyan },
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing[1] },
  entries: { gap: spacing[2] },
  // The Add button stays pinned under the scrolling content, as in the frames.
  actions: { paddingHorizontal: spacing[6], paddingVertical: spacing[2] },
  // Figma: the failure message floats 23px above the bottom button's area.
  toggleError: { position: 'absolute', left: spacing[6], right: spacing[6], bottom: '100%', marginBottom: 23 },
});
