import { Eye, EyeSlash } from 'phosphor-react-native';
import { useState } from 'react';
import { Pressable, Text, TextInput as RNTextInput, View, type TextInputProps } from 'react-native';

import { colors } from '@/constants';

import { styles } from './textInput.styles';

type TextInputComponentProps = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  /** Error message. When set, the field shows the error border and message. */
  error?: string;
  /** Taller field for longer text. */
  multiline?: boolean;
  /** Hides the text and shows the eye button to reveal it. */
  password?: boolean;
  autoCapitalize?: TextInputProps['autoCapitalize'];
  keyboardType?: TextInputProps['keyboardType'];
};

export default function TextInput({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  multiline = false,
  password = false,
  autoCapitalize,
  keyboardType,
}: TextInputComponentProps) {
  const [hidden, setHidden] = useState(password);
  const EyeIcon = hidden ? Eye : EyeSlash;

  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.surface, multiline && styles.multiline, error ? styles.surfaceError : null]}>
        <RNTextInput
          accessibilityLabel={label}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.muted}
          secureTextEntry={hidden}
          multiline={multiline}
          autoCapitalize={autoCapitalize}
          keyboardType={keyboardType}
          style={[styles.value, multiline && styles.valueMultiline]}
        />
        {password ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={hidden ? 'Show password' : 'Hide password'}
            onPress={() => setHidden((current) => !current)}
            hitSlop={8}
          >
            <EyeIcon size={18} color={colors.quiet} weight="bold" />
          </Pressable>
        ) : null}
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}
