import type { Href } from 'expo-router';

export type DevScreen = { label: string; href: Href };

// Every built screen. Each UI card adds its own screen here with one line, so it can be
// opened from the DEV button on a normal run.
// Routes Metro has not generated types for yet are cast with `as Href`. The Release prep card deletes the dev menu.
export const devScreens: DevScreen[] = [
  { label: 'Home', href: '/home' },
  { label: 'Sign up', href: '/sign-up' as Href },
  { label: 'Sign in', href: '/sign-in' },
  { label: 'Add item', href: '/add-item' as Href },
  { label: 'Item: Kyoto (planned)', href: '/item/kyoto' as Href },
  { label: 'Item: Gardens (not started)', href: '/item/gardens' as Href },
  { label: 'Item: Desert festival (no itinerary)', href: '/item/desert' as Href },
  { label: 'Item: Hot-air balloon (completed)', href: '/item/balloon' as Href },
  { label: 'Edit item (Kyoto)', href: '/edit-item/kyoto' as Href },
  { label: 'Add itinerary entry (Kyoto)', href: '/add-entry/kyoto' as Href },
  { label: 'Edit itinerary entry (Nishiki Market)', href: '/edit-entry/kyoto-2' as Href },
  { label: 'Delete item confirmation (Kyoto)', href: '/delete-item/kyoto' as Href },
  { label: 'Component gallery', href: '/dev/components' },
];
