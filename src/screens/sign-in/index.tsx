import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BrandLockup from '@/components/BrandLockup';
import Button from '@/components/Button';
import HeroCard from '@/components/HeroCard';
import TextInput from '@/components/TextInput';
import { useSignIn } from '@/hooks/useSignIn';

import { styles } from './signIn.styles';

export default function SignInScreen() {
  const { email, setEmail, password, setPassword, onSignIn, onSignUp } = useSignIn();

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
        <View style={styles.fields}>
          <TextInput
            label="EMAIL"
            placeholder="you@example.com"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />
          <TextInput
            label="PASSWORD"
            placeholder="Enter your password"
            value={password}
            onChangeText={setPassword}
            password
          />
          <View style={styles.textButton}>
            {/* No frame shows where this goes, so it does nothing yet. */}
            <Button kind="text" color="blue" label="Forgot password?" fullWidth />
          </View>
        </View>
      </ScrollView>
      <View style={styles.actions}>
        <Button label="Sign in" onPress={onSignIn} />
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
