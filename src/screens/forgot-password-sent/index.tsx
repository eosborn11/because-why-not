import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BrandLockup from '@/components/BrandLockup';
import Button from '@/components/Button';
import HeroCard from '@/components/HeroCard';
import { useForgotPasswordSent } from '@/hooks/useForgotPasswordSent';
import { styles } from '@/screens/forgot-password/forgotPassword.styles';

import { copy } from './forgotPasswordSent.functions';

// Forgot password, step 2: tells the person to check their email.
export default function ForgotPasswordSentScreen() {
  const { onBackToSignIn, onSendAgain } = useForgotPasswordSent();

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
        <BrandLockup />
        <HeroCard layout="passport" eyebrow={copy.eyebrow} title={copy.title} accentTitle={copy.accentTitle} motto={copy.motto} />
        <View style={styles.heading}>
          <Text style={styles.title}>{copy.heading}</Text>
          <Text style={styles.subtitle}>{copy.subtitle}</Text>
        </View>
      </ScrollView>
      <View style={styles.actions}>
        <Button label={copy.backToSignIn} onPress={onBackToSignIn} />
        <View style={styles.promptRow}>
          <Text style={styles.prompt}>{copy.prompt}</Text>
          <View style={styles.textButton}>
            <Button kind="text" color="blue" label={copy.sendAgain} onPress={onSendAgain} fullWidth />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
