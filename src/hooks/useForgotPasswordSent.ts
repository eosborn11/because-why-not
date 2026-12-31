import { useRouter } from 'expo-router';

// Navigation for the Forgot password "Check your inbox" screen. Nothing is sent yet.
export function useForgotPasswordSent() {
  const router = useRouter();

  const onBackToSignIn = () => router.replace('/sign-in');
  // Sending the email again needs the real reset email (the Auth cards), so it does nothing yet.
  const onSendAgain = () => {};

  return { onBackToSignIn, onSendAgain };
}
