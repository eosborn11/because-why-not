import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BackAndTitleBar from '@/components/BackAndTitleBar';
import Button from '@/components/Button';
import { useAccount } from '@/hooks/useAccount';

import { copy } from './account.functions';
import { styles } from './account.styles';

// The Account screen, opened from the person icon on Home. Sign out goes to Sign in;
// Delete account opens the confirmation.
export default function AccountScreen() {
  const { email, onBack, onSignOut, onDelete } = useAccount();

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
        <BackAndTitleBar label={copy.backLabel} onBack={onBack} color="orange" />
        <View style={styles.heading}>
          <Text style={styles.eyebrow}>{copy.eyebrow}</Text>
          <Text style={styles.title}>{copy.title}</Text>
          <Text style={styles.subtitle}>{copy.subtitle}</Text>
        </View>
        <View style={styles.signedIn}>
          <Text style={styles.signedInLabel}>{copy.signedInAs}</Text>
          <Text style={styles.email}>{email}</Text>
        </View>
      </ScrollView>
      <View style={styles.actions}>
        <Button label={copy.signOut} kind="secondary" color="blue" showIcon={false} onPress={onSignOut} />
        <Button label={copy.deleteAccount} kind="danger" onPress={onDelete} />
      </View>
    </SafeAreaView>
  );
}
