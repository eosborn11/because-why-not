import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BrandLockup from '@/components/BrandLockup';
import Button from '@/components/Button';
import HeroCard from '@/components/HeroCard';
import TextInput from '@/components/TextInput';
import { useResetPassword } from '@/hooks/useResetPassword';
import { styles } from '@/screens/forgot-password/forgotPassword.styles';

import { copy } from './resetPassword.functions';

// Forgot password, step 3: choose a new password. It is opened by the link in the reset email;
// until the Auth cards add that link, the DEV menu opens it.
export default function ResetPasswordScreen() {
  const { password, setPassword, confirm, setConfirm, onSave, onSignIn } = useResetPassword();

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
              label={copy.passwordLabel}
              placeholder={copy.passwordPlaceholder}
              value={password}
              onChangeText={setPassword}
              password
            />
            <TextInput
              label={copy.confirmLabel}
              placeholder={copy.confirmPlaceholder}
              value={confirm}
              onChangeText={setConfirm}
              password
            />
          </View>
        </ScrollView>
        <View style={styles.actions}>
          <Button label={copy.save} onPress={onSave} />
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
