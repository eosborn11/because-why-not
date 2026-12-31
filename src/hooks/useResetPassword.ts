import { useRouter } from 'expo-router';
import { useState } from 'react';

// Form state and navigation for the New password screen. Nothing is checked or saved yet:
// the Auth cards change what onSave does, not the screen.
export function useResetPassword() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  const onSave = () => router.replace('/sign-in');
  const onSignIn = () => router.replace('/sign-in');

  return { password, setPassword, confirm, setConfirm, onSave, onSignIn };
}
