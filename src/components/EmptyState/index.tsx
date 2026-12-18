import { Text, View } from 'react-native';

import GradientFrame from '@/components/GradientFrame';
import OrbitArtwork from '@/components/OrbitArtwork';
import { colors, radii } from '@/constants';

import { styles } from './emptyState.styles';

type EmptyStateProps = {
  title?: string;
  description?: string;
};

export default function EmptyState({
  title = 'The possibilities are endless.',
  description = 'I know you haven’t seen it all.',
}: EmptyStateProps) {
  return (
    <GradientFrame border="afterglow" radius={radii.pill} fill={colors.panel} innerStyle={styles.surface} style={styles.frame}>
      <View style={styles.art}>
        <OrbitArtwork size={75} />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
    </GradientFrame>
  );
}
