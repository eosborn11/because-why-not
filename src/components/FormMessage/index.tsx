import { Text, View } from 'react-native';

import { styles, toneStyles, type FormMessageTone } from './formMessage.styles';

type FormMessageProps = {
  message: string;
  /** error is red (a form failed). warning is orange (offline). */
  tone?: FormMessageTone;
};

// The tinted box that carries one sentence about the whole form or screen, such as
// "That email and password don't match." Field-level errors use TextInput's `error` instead.
export default function FormMessage({ message, tone = 'error' }: FormMessageProps) {
  const toneStyle = toneStyles[tone];
  return (
    <View accessible accessibilityRole="alert" style={[styles.box, toneStyle.box]}>
      <Text style={[styles.text, toneStyle.text]}>{message}</Text>
    </View>
  );
}
