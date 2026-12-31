import { useRouter, type Href } from 'expo-router';

import { sampleAccount } from '@/constants/sample-data';

// Navigation for the Account screen. Nothing is signed out or deleted yet:
// the Logic cards change what these do, not the screen.
export function useAccount() {
  const router = useRouter();

  const onBack = () => router.back();
  // replace, so Back from Sign in does not return to a signed-out Account screen.
  const onSignOut = () => router.replace('/sign-in');
  // The /delete-account route is added by this card, so the typed route is cast until Metro regenerates the types.
  const onDelete = () => router.push('/delete-account' as Href);

  return { email: sampleAccount.email, onBack, onSignOut, onDelete };
}
