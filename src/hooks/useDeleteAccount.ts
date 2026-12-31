import { useRouter } from 'expo-router';

// Navigation for the Delete account confirmation. Nothing is deleted yet:
// the Logic and Data cards change what onConfirm does, not the screen.
export function useDeleteAccount() {
  const router = useRouter();

  // Delete account goes to Sign in as if the account was closed. replace, so Back does not return to it.
  const onConfirm = () => router.replace('/sign-in');
  // Keep account closes the confirmation and lands back on Account.
  const onKeep = () => router.back();

  return { onConfirm, onKeep };
}
