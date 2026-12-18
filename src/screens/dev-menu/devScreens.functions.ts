import type { Href } from 'expo-router';

export type DevScreen = { label: string; href: Href };

// Every built screen. Each UI card adds its own screen here with one line, so it can be
// opened from the DEV button on a normal run. The Release prep card deletes the dev menu.
export const devScreens: DevScreen[] = [
  { label: 'Home', href: '/home' },
  { label: 'Sign in', href: '/sign-in' },
  { label: 'Component gallery', href: '/dev/components' },
];
