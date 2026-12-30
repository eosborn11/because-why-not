import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BrandLockup from '@/components/BrandLockup';
import Button from '@/components/Button';
import FormMessage from '@/components/FormMessage';
import HeroCard from '@/components/HeroCard';
import TextInput from '@/components/TextInput';
import { useSignIn } from '@/hooks/useSignIn';

import { styles } from './signIn.styles';

// Copy as drawn in the Sign in state frames.
const messages = {
  'wrong-details': "That email and password don't match. Try again.",
  'network-failure': "Can't reach the server. Check your connection and try again.",
} as const;

export default function SignInScreen() {
  const { email, setEmail, password, setPassword, onSignIn, onSignUp, state } = useSignIn();
  const fieldErrors = state === 'field-errors';
  const loading = state === 'loading';
  const message = state === 'wrong-details' || state === 'network-failure' ? messages[state] : null;

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      {/* Lifts the form and the buttons above the keyboard on iOS; Android resizes the window itself. */}
      <KeyboardAvoidingView style={styles.keyboard} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent} keyboardShouldPersistTaps="handled">
        <BrandLockup />
        <HeroCard
          layout="passport"
          eyebrow="02 / RETURNING EXPLORER"
          title="Back for"
          accentTitle="more?"
          motto="SAY YES TO THE DETOUR."
        />
        <View style={styles.heading}>
          <Text style={styles.title}>Sign in</Text>
          <Text style={styles.subtitle}>Pick up where your curiosity left off.</Text>
        </View>
        <View style={[styles.fields, state === 'network-failure' && styles.fieldsTight]}>
          <TextInput
            label={fieldErrors ? 'EMAIL *' : 'EMAIL'}
            error={fieldErrors ? 'Enter a valid email address.' : undefined}
            placeholder={fieldErrors ? 'you@example' : 'you@example.com'}
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />
          {/* The error look has no eye button; the key remounts the field so it shows the text again. */}
          <TextInput
            key={fieldErrors ? 'password-error' : 'password'}
            label={fieldErrors ? 'PASSWORD *' : 'PASSWORD'}
            error={fieldErrors ? 'Password is required.' : undefined}
            placeholder="Enter your password"
            value={password}
            onChangeText={setPassword}
            password={!fieldErrors}
          />
          <View style={styles.textButton}>
            {/* No frame shows where this goes, so it does nothing yet. */}
            <Button kind="text" color="blue" label="Forgot password?" fullWidth />
          </View>
          {message ? <FormMessage message={message} /> : null}
        </View>
      </ScrollView>
      <View style={styles.actions}>
        {/* Loading is the normal button, dimmed and not tappable. */}
        <View style={loading ? styles.loading : undefined} pointerEvents={loading ? 'none' : 'auto'}>
          <Button label={loading ? 'Signing in…' : 'Sign in'} onPress={onSignIn} showIcon={!loading} />
        </View>
        <View style={styles.signUpRow}>
          <Text style={styles.signUpPrompt}>New around here?</Text>
          <View style={styles.textButton}>
            <Button kind="text" color="blue" label="Sign up" onPress={onSignUp} fullWidth />
          </View>
        </View>
      </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
