import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BrandLockup from '@/components/BrandLockup';
import Button from '@/components/Button';
import HeroCard from '@/components/HeroCard';
import TextInput from '@/components/TextInput';
import { useForgotPassword } from '@/hooks/useForgotPassword';

import { copy } from './forgotPassword.functions';
import { styles } from './forgotPassword.styles';

// Forgot password, step 1: ask for the email. "Send reset link" goes to Check your inbox.
export default function ForgotPasswordScreen() {
  const { email, setEmail, onSend, onSignIn } = useForgotPassword();

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      {/* Lifts the form and the buttons above the keyboard on iOS; Android resizes the window itself. */}
      <KeyboardAvoidingView style={styles.keyboard} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent} keyboardShouldPersistTaps="handled">
          <BrandLockup />
          <HeroCard layout="passport" eyebrow={copy.eyebrow} title={copy.title} accentTitle={copy.accentTitle} motto={copy.motto} />
          <View style={styles.heading}>
            <Text style={styles.title}>{copy.heading}</Text>
            <Text style={styles.subtitle}>{copy.subtitle}</Text>
          </View>
          <View style={styles.fields}>
            <TextInput
              label={copy.emailLabel}
              placeholder={copy.emailPlaceholder}
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
            />
          </View>
        </ScrollView>
        <View style={styles.actions}>
          <Button label={copy.send} onPress={onSend} />
          <View style={styles.promptRow}>
            <Text style={styles.prompt}>{copy.prompt}</Text>
            <View style={styles.textButton}>
              <Button kind="text" color="blue" label={copy.signIn} onPress={onSignIn} fullWidth />
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
