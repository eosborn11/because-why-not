import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Modal, Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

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
    router.push(screen.href);
  };

  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Open the dev screen menu"
        onPress={() => setOpen(true)}
        style={[styles.pill, { bottom: insets.bottom + 8 }]}
      >
        <Text style={styles.pillLabel}>DEV</Text>
      </Pressable>
      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable style={styles.backdrop} onPress={() => setOpen(false)}>
          <View style={[styles.sheet, { paddingBottom: insets.bottom + 24 }]}>
            <Text style={styles.heading}>BUILT SCREENS</Text>
            {devScreens.map((screen) => (
              <Pressable key={screen.label} accessibilityRole="button" onPress={() => go(screen)} style={styles.row}>
                <Text style={styles.rowLabel}>{screen.label}</Text>
              </Pressable>
            ))}
          </View>
        </Pressable>
      </Modal>
    </>
  );
}
