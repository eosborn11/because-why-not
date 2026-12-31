import { useLocalSearchParams, useRouter, type Href } from 'expo-router';
import { useState } from 'react';

// The looks a Sign in screen can have besides the normal one. Nothing triggers them yet:
// the DEV menu opens each with ?state=..., and the Connect auth screens card swaps that
// for real results.
export type SignInState = 'wrong-details' | 'field-errors' | 'loading' | 'network-failure';

const signInStates: SignInState[] = ['wrong-details', 'field-errors', 'loading', 'network-failure'];

// Form state and navigation for the Sign in screen. Nothing is validated or sent yet:
// the Connect auth screens card changes what onSignIn does, not the screen.
export function useSignIn() {
  const router = useRouter();
  const { state: stateParam } = useLocalSearchParams<{ state?: string }>();
  // Preview only: the ?state= looks are for the DEV menu, so a release build ignores them.
  const state = __DEV__ ? signInStates.find((value) => value === stateParam) : undefined;
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // replace, not push, so Back from Home does not return to Sign in.
  const onSignIn = () => router.replace('/home');
  // The /sign-up route is added by the Sign up card, so the typed route is cast until then.
  const onSignUp = () => router.push('/sign-up' as Href);
  // The /forgot-password route is added by the Forgot password card, so the typed route is cast until then.
  const onForgotPassword = () => router.push('/forgot-password' as Href);

  return { email, setEmail, password, setPassword, onSignIn, onSignUp, onForgotPassword, state };
}
