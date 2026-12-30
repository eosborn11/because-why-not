import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BrandLockup from '@/components/BrandLockup';
import Button from '@/components/Button';
import FormMessage from '@/components/FormMessage';
import HeroCard from '@/components/HeroCard';
import TextInput from '@/components/TextInput';
import { useSignUp } from '@/hooks/useSignUp';

import { styles } from './signUp.styles';

// The "Check your inbox" frame: shown after the account is made, until the email link is tapped.
function CheckInbox({ onBackToSignIn }: { onBackToSignIn: () => void }) {
  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
        <BrandLockup />
        <HeroCard
          layout="passport"
          eyebrow="03 / ALMOST THERE"
          title="Almost"
          accentTitle="there."
          motto="SAY YES TO THE DETOUR."
        />
        <View style={styles.heading}>
          <Text style={styles.title}>Check your inbox</Text>
          <Text style={styles.subtitle}>We sent you a link to confirm your email. Tap it to finish creating your account.</Text>
        </View>
      </ScrollView>
      <View style={styles.actions}>
        <Button label="Back to sign in" onPress={onBackToSignIn} />
        <View style={styles.signInRow}>
          <Text style={styles.signInPrompt}>Nothing yet?</Text>
          <View style={styles.textButton}>
            {/* Sending the email again needs the real account setup, so it does nothing yet. */}
            <Button kind="text" color="blue" label="Send again" fullWidth />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

export default function SignUpScreen() {
  const { name, setName, email, setEmail, password, setPassword, onCreateAccount, onSignIn, state } = useSignUp();
  const fieldErrors = state === 'field-errors';
  const emailInUse = state === 'email-in-use';
  const loading = state === 'loading';

  if (state === 'inbox') {
    return <CheckInbox onBackToSignIn={onSignIn} />;
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      {/* Lifts the form and the buttons above the keyboard on iOS; Android resizes the window itself. */}
      <KeyboardAvoidingView style={styles.keyboard} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent} keyboardShouldPersistTaps="handled">
          <BrandLockup />
          <HeroCard
            layout="passport"
            eyebrow="01 / NEW PASSPORT"
            title="Make it"
            accentTitle="happen."
            motto="SAY YES TO THE DETOUR."
          />
          <View style={styles.heading}>
            <Text style={styles.title}>Create your account</Text>
            <Text style={styles.subtitle}>Big plans, little detours. Keep them all here.</Text>
          </View>
          <View style={[styles.fields, (fieldErrors || emailInUse) && styles.fieldsTight]}>
            <TextInput
              label={fieldErrors ? 'NAME *' : 'NAME'}
              error={fieldErrors ? 'Tell us what to call you.' : undefined}
              placeholder="Your name"
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
            />
            <TextInput
              label="EMAIL"
              placeholder="you@example.com"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
            />
            {/* The error look has no eye button; the key remounts the field so it shows the text again. */}
            <TextInput
              key={fieldErrors ? 'password-error' : 'password'}
              label={fieldErrors ? 'PASSWORD *' : 'PASSWORD'}
              error={fieldErrors ? 'Use at least 8 characters.' : undefined}
              placeholder="At least 8 characters"
              value={password}
              onChangeText={setPassword}
              password={!fieldErrors}
            />
            {emailInUse ? <FormMessage message="We couldn't create that account. Try again." /> : null}
          </View>
        </ScrollView>
        <View style={styles.actions}>
          {/* Loading is the normal button, dimmed and not tappable. */}
          <View style={loading ? styles.loading : undefined} pointerEvents={loading ? 'none' : 'auto'}>
            <Button label={loading ? 'Creating account…' : 'Create account'} onPress={onCreateAccount} showIcon={!loading} />
          </View>
          <View style={styles.signInRow}>
            <Text style={styles.signInPrompt}>Already have an account?</Text>
            <View style={styles.textButton}>
              <Button kind="text" color="blue" label="Sign in" onPress={onSignIn} fullWidth />
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
