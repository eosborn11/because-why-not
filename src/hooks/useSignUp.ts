import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';

// The looks a Sign up screen can have besides the normal one. Nothing triggers them yet:
// the DEV menu opens each with ?state=..., and the Connect auth screens card swaps that
// for real results.
export type SignUpState = 'field-errors' | 'email-in-use' | 'loading' | 'inbox';

const signUpStates: SignUpState[] = ['field-errors', 'email-in-use', 'loading', 'inbox'];

// Form state and navigation for the Sign up screen. Nothing is validated or sent yet:
// the Connect auth screens card changes what onCreateAccount does, not the screen.
export function useSignUp() {
  const router = useRouter();
  const { state: stateParam } = useLocalSearchParams<{ state?: string }>();
  // Preview only: the ?state= looks are for the DEV menu, so a release build ignores them.
  const state = __DEV__ ? signUpStates.find((value) => value === stateParam) : undefined;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // replace, not push, so Back from Home does not return to Sign up.
  const onCreateAccount = () => router.replace('/home');
  const onSignIn = () => router.replace('/sign-in');

  return { name, setName, email, setEmail, password, setPassword, onCreateAccount, onSignIn, state };
}
