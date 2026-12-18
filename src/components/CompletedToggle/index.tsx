import { Pressable, Text, View } from 'react-native';

import Gradient from '@/components/Gradient';

import { styles } from './completedToggle.styles';

type CompletedToggleProps = {
  value: boolean;
  onValueChange: (value: boolean) => void;
  label?: string;
};

export default function CompletedToggle({ value, onValueChange, label = 'Mission Accomplished' }: CompletedToggleProps) {
  const thumb = <View style={[styles.thumb, value ? styles.thumbOn : styles.thumbOff]} />;
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityLabel={label}
      accessibilityState={{ checked: value }}
      onPress={() => onValueChange(!value)}
      style={styles.row}
    >
      <Text style={styles.label}>{label}</Text>
      {value ? (
        <Gradient name="voltage" style={[styles.track, styles.trackOn]}>
          {thumb}
        </Gradient>
      ) : (
        <View style={[styles.track, styles.trackOff]}>{thumb}</View>
      )}
    </Pressable>
  );
}
