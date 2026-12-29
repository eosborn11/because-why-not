import { useRouter } from 'expo-router';
import { useState } from 'react';

// Form state and navigation for the Sign up screen. Nothing is validated or sent yet:
// the Connect auth screens card changes what onCreateAccount does, not the screen.
export function useSignUp() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // replace, not push, so Back from Home does not return to Sign up.
  const onCreateAccount = () => router.replace('/home');
  const onSignIn = () => router.replace('/sign-in');

  return { name, setName, email, setEmail, password, setPassword, onCreateAccount, onSignIn };
}
