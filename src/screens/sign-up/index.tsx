import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BrandLockup from '@/components/BrandLockup';
import Button from '@/components/Button';
import HeroCard from '@/components/HeroCard';
import TextInput from '@/components/TextInput';
import { useSignUp } from '@/hooks/useSignUp';

import { styles } from './signUp.styles';

export default function SignUpScreen() {
  const { name, setName, email, setEmail, password, setPassword, onCreateAccount, onSignIn } = useSignUp();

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
          <View style={styles.fields}>
            <TextInput
              label="NAME"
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
            <TextInput
              label="PASSWORD"
              placeholder="At least 8 characters"
              value={password}
              onChangeText={setPassword}
              password
            />
          </View>
        </ScrollView>
        <View style={styles.actions}>
          <Button label="Create account" onPress={onCreateAccount} />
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
