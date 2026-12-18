import { Text, View } from 'react-native';

import TicketLogo from '@/components/TicketLogo';

import { styles } from './brandLockup.styles';

export default function BrandLockup() {
  return (
    <View style={styles.row}>
      <TicketLogo size={32} />
      <Text style={styles.wordmark}>Because Why Not?</Text>
    </View>
  );
}
