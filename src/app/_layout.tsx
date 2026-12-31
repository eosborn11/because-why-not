import '../../global.css';

import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { colors } from '@/constants/colors';
import { useAppFonts } from '@/hooks/useAppFonts';
import DevMenu from '@/screens/dev-menu';

// Keep the splash screen up until the fonts are ready.
SplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  const ready = useAppFonts();

  useEffect(() => {
    if (ready) SplashScreen.hideAsync();
  }, [ready]);

  if (!ready) return null;

  return (
    <>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.night } }}>
        {/* A confirmation, not a page: fade in over the Item screen instead of sliding in with it. */}
        <Stack.Screen name="delete-item/[id]" options={{ animation: 'fade' }} />
        <Stack.Screen name="delete-account" options={{ animation: 'fade' }} />
      </Stack>
      {/* Development builds only: lists the built screens so they can be opened on a normal run. */}
      {__DEV__ ? <DevMenu /> : null}
    </>
  );
}
