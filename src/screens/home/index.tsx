import { Text, View } from 'react-native';

import { styles } from './home.styles';

// Placeholder until the Home cards replace it. It shows one line per font
// (Space Grotesk, Inter, Space Mono) so the Foundation fonts can be checked.
// Other screens are opened from the DEV button (see src/screens/dev-menu).
export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.display}>Because, Why Not?</Text>
      <Text style={styles.body}>Excuse? Do it anyway!</Text>
      <Text style={styles.mono}>FOUNDATION CHECK</Text>
    </View>
  );
}
