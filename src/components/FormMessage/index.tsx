import { Text, View } from 'react-native';

import { floatingErrorBox, styles, toneStyles, type FormMessageTone } from './formMessage.styles';

type FormMessageProps = {
  message: string;
  /** error is red (a form failed). warning is orange (offline). */
  tone?: FormMessageTone;
  /** The box sits on top of other content, so its fill is solid. The warning tone is always solid. */
  floating?: boolean;
};

// The tinted box that carries one sentence about the whole form or screen, such as
// "That email and password don't match." Field-level errors use TextInput's `error` instead.
export default function FormMessage({ message, tone = 'error', floating = false }: FormMessageProps) {
  const toneStyle = toneStyles[tone];
  return (
    <View accessible accessibilityRole="alert" style={[styles.box, toneStyle.box, floating && tone === 'error' ? floatingErrorBox : null]}>
      <Text style={[styles.text, toneStyle.text]}>{message}</Text>
    </View>
  );
}
