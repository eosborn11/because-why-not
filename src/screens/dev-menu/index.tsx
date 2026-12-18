import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Modal, Pressable, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { spacing } from '@/constants';

import { devScreens, type DevScreen } from './devScreens.functions';
import { styles } from './devMenu.styles';

// Development only. A small DEV button floats on every screen; tapping it lists the built
// screens so any of them can be opened from a normal run. Mounted once in the root layout.
export default function DevMenu() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [open, setOpen] = useState(false);

  const go = (screen: DevScreen) => {
    setOpen(false);
    // navigate, not push, so hopping between screens does not grow the back stack.
    router.navigate(screen.href);
  };

  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Open the dev screen menu"
        onPress={() => setOpen(true)}
        style={[styles.pill, { bottom: insets.bottom + spacing[2] }]}
      >
        <Text style={styles.pillLabel}>DEV</Text>
      </Pressable>
      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable style={styles.backdrop} onPress={() => setOpen(false)}>
          {/* A Pressable (not a View) so taps on the sheet itself do not reach the backdrop and close it. */}
          <Pressable onPress={() => {}} style={[styles.sheet, { paddingBottom: insets.bottom + spacing[6] }]}>
            <Text style={styles.heading}>BUILT SCREENS</Text>
            {devScreens.map((screen) => (
              <Pressable key={String(screen.href)} accessibilityRole="button" onPress={() => go(screen)} style={styles.row}>
                <Text style={styles.rowLabel}>{screen.label}</Text>
              </Pressable>
            ))}
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}
