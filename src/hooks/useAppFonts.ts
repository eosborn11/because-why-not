import { useFonts } from 'expo-font';

import { fontAssets } from '@/constants/fonts';

// Loads the app fonts. `ready` turns true when they are loaded, or when loading failed
// (the app then falls back to system fonts instead of staying on the splash screen forever).
export function useAppFonts() {
  const [loaded, error] = useFonts(fontAssets);
  return loaded || Boolean(error);
}
