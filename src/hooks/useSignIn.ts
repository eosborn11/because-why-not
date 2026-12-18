import { useRouter, type Href } from 'expo-router';
import { useState } from 'react';

// Form state and navigation for the Sign in screen. Nothing is validated or sent yet:
// the Connect auth screens card changes what onSignIn does, not the screen.
export function useSignIn() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // replace, not push, so Back from Home does not return to Sign in.
  const onSignIn = () => router.replace('/home');
  // The /sign-up route is added by the Sign up card, so the typed route is cast until then.
  const onSignUp = () => router.push('/sign-up' as Href);

  return { email, setEmail, password, setPassword, onSignIn, onSignUp };
}
