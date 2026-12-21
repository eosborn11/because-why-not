import { Inter_400Regular, Inter_600SemiBold } from '@expo-google-fonts/inter';
import { SpaceGrotesk_700Bold } from '@expo-google-fonts/space-grotesk';
import { SpaceMono_400Regular, SpaceMono_700Bold } from '@expo-google-fonts/space-mono';

// Map passed to expo-font's useFonts. Keys are the family names used in styles.
export const fontAssets = {
  Inter_400Regular,
  Inter_600SemiBold,
  SpaceGrotesk_700Bold,
  SpaceMono_400Regular,
  SpaceMono_700Bold,
};

// Figma roles: D = display (Space Grotesk Bold), B = bold body (Inter SemiBold), R = regular (Inter), M = mono (Space Mono Bold). The loading terminal also uses Space Mono Regular.
export const fontFamily = {
  display: 'SpaceGrotesk_700Bold',
  bold: 'Inter_600SemiBold',
  regular: 'Inter_400Regular',
  mono: 'SpaceMono_700Bold',
  monoRegular: 'SpaceMono_400Regular',
} as const;
