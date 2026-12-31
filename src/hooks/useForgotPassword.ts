import { useRouter, type Href } from 'expo-router';
import { useState } from 'react';

// Form state and navigation for the Forgot password Request screen. No email is sent yet:
// the Auth cards change what onSend does, not the screen.
export function useForgotPassword() {
  const router = useRouter();
  const [email, setEmail] = useState('');

  // replace, so Back from Check your inbox does not return to the form.
  // The Forgot password routes are added by this card, so the typed routes are cast until Metro regenerates the types.
  const onSend = () => router.replace('/forgot-password-sent' as Href);
  const onSignIn = () => router.replace('/sign-in');

  return { email, setEmail, onSend, onSignIn };
}
