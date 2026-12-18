import { View } from 'react-native';

import Gradient from '@/components/Gradient';

import { styles } from './loadingCard.styles';

// Placeholder card shown while the list is loading.
export default function LoadingCard() {
  return (
    <View style={styles.card} accessibilityLabel="Loading" accessibilityRole="progressbar">
      <Gradient name="skeleton" style={styles.icon} />
      <View style={styles.text}>
        <Gradient name="skeleton" style={styles.title} />
        <Gradient name="skeleton" style={styles.metadata} />
      </View>
    </View>
  );
}
