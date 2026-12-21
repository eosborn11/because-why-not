import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useRef } from 'react';
import { Animated, Easing, Text, View } from 'react-native';

import { getGradientColors } from '@/components/Gradient/gradient.functions';
import { gradients } from '@/constants';

import { cursorChar, fillDuration, startProgress, terminalLines } from './terminalLoader.functions';
import { styles } from './terminalLoader.styles';

// The Home loading state: a little terminal that "opens the file cabinet". The cursor blinks and the bar keeps filling.
// Figma draws the border and the bar left to right (the shared Gradient is diagonal), so this draws its own horizontal gradient.
const sideways = { start: { x: 0, y: 0 }, end: { x: 1, y: 0 } } as const;
const glacier = getGradientColors(gradients.filterChip, 1);

export default function TerminalLoader() {
  const progress = useRef(new Animated.Value(startProgress)).current;
  const cursor = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const blink = Animated.loop(
      Animated.sequence([
        Animated.timing(cursor, { toValue: 0, duration: 0, delay: 500, useNativeDriver: true }),
        Animated.timing(cursor, { toValue: 1, duration: 0, delay: 500, useNativeDriver: true }),
      ]),
    );
    // Starts at the frame's 65%, fills to the end, then starts over from empty.
    let stopped = false;
    const fill = (from: number) => {
      progress.setValue(from);
      Animated.timing(progress, {
        toValue: 1,
        duration: (1 - from) * fillDuration,
        easing: Easing.linear,
        useNativeDriver: false,
      }).start(({ finished }) => {
        if (finished && !stopped) fill(0);
      });
    };
    blink.start();
    fill(startProgress);
    return () => {
      stopped = true;
      blink.stop();
      progress.stopAnimation();
    };
  }, [cursor, progress]);

  const width = progress.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] });

  return (
    <LinearGradient colors={glacier} {...sideways} style={styles.border}>
      <View style={styles.surface} accessible accessibilityRole="progressbar" accessibilityLabel="Loading your list">
        {terminalLines.map((line) => (
          <Text key={line.text} style={[styles.line, line.tone === 'ok' ? styles.ok : styles.busy]}>
            {line.text}
          </Text>
        ))}
        <Animated.Text style={[styles.line, styles.busy, { opacity: cursor }]}>{cursorChar}</Animated.Text>
        <View style={styles.spacer} />
        <View style={styles.track}>
          <Animated.View style={{ width }}>
            <LinearGradient colors={glacier} {...sideways} style={styles.fill} />
          </Animated.View>
        </View>
      </View>
    </LinearGradient>
  );
}
