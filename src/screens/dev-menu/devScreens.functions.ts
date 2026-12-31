import type { Href } from 'expo-router';

export type DevScreen = { label: string; href: Href };

// Every built screen. Each UI card adds its own screen here with one line, so it can be
// opened from the DEV button on a normal run.
// Routes Metro has not generated types for yet are cast with `as Href`. The Release prep card deletes the dev menu.
export const devScreens: DevScreen[] = [
  { label: 'Home', href: '/home' },
  { label: 'Sign up', href: '/sign-up' as Href },
  { label: 'Home: load failed', href: '/home?state=load-failed' as Href },
  { label: 'Home: offline', href: '/home?state=offline' as Href },
  { label: 'Add item: save failed', href: '/add-item?state=save-failed' as Href },
  { label: 'Edit item: save failed (Kyoto)', href: '/edit-item/kyoto?state=save-failed' as Href },
  { label: 'Add itinerary entry: save failed', href: '/add-entry/kyoto?state=save-failed' as Href },
  { label: 'Edit itinerary entry: save failed', href: '/edit-entry/kyoto-2?state=save-failed' as Href },
  { label: 'Delete item: delete failed', href: '/delete-item/kyoto?state=delete-failed' as Href },
  { label: 'Item: toggle failed (Kyoto)', href: '/item/kyoto?state=toggle-failed' as Href },
  { label: 'Sign in', href: '/sign-in' },
  { label: 'Sign in: wrong details', href: '/sign-in?state=wrong-details' as Href },
  { label: 'Sign in: field errors', href: '/sign-in?state=field-errors' as Href },
  { label: 'Sign in: loading', href: '/sign-in?state=loading' as Href },
  { label: 'Sign in: network failure', href: '/sign-in?state=network-failure' as Href },
  { label: 'Sign up: field errors', href: '/sign-up?state=field-errors' as Href },
  { label: 'Sign up: email in use', href: '/sign-up?state=email-in-use' as Href },
  { label: 'Sign up: loading', href: '/sign-up?state=loading' as Href },
  { label: 'Sign up: check your inbox', href: '/sign-up?state=inbox' as Href },
  { label: 'Forgot password: request', href: '/forgot-password' as Href },
  { label: 'Forgot password: check your inbox', href: '/forgot-password-sent' as Href },
  { label: 'Forgot password: new password', href: '/reset-password' as Href },
  { label: 'Add item', href: '/add-item' as Href },
  { label: 'Item: Kyoto (planned)', href: '/item/kyoto' as Href },
  { label: 'Item: Gardens (not started)', href: '/item/gardens' as Href },
  { label: 'Item: Desert festival (no itinerary)', href: '/item/desert' as Href },
  { label: 'Item: Hot-air balloon (completed)', href: '/item/balloon' as Href },
  { label: 'Edit item (Kyoto)', href: '/edit-item/kyoto' as Href },
  { label: 'Add itinerary entry (Kyoto)', href: '/add-entry/kyoto' as Href },
  { label: 'Edit itinerary entry (Nishiki Market)', href: '/edit-entry/kyoto-2' as Href },
  { label: 'Delete item confirmation (Kyoto)', href: '/delete-item/kyoto' as Href },
  { label: 'Account', href: '/account' as Href },
  { label: 'Delete account confirmation', href: '/delete-account' as Href },
  { label: 'Component gallery', href: '/dev/components' },
];
