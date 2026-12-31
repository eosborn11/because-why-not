import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BackAndTitleBar from '@/components/BackAndTitleBar';
import Button from '@/components/Button';
import CompletedToggle from '@/components/CompletedToggle';
import FormMessage from '@/components/FormMessage';
import ItemCategoryChip from '@/components/ItemCategoryChip';
import TextInput from '@/components/TextInput';
import { useAddItem } from '@/hooks/useAddItem';

import { chipRows, copy } from './addItem.functions';
import { styles } from './addItem.styles';

// The Add item form. Home's + button opens it; Back and a valid "Add to my list" both return to Home.
export default function AddItemScreen() {
  const form = useAddItem();

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      {/* Lifts the form and the button above the keyboard on iOS; Android resizes the window itself. */}
      <KeyboardAvoidingView style={styles.keyboard} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent} keyboardShouldPersistTaps="handled">
          <BackAndTitleBar label={copy.backLabel} onBack={form.onBack} color="orange" />
          <View style={styles.heading}>
            <Text style={styles.eyebrow}>{copy.eyebrow}</Text>
            <Text style={styles.title}>{copy.title}</Text>
            <Text style={styles.subtitle}>{copy.subtitle}</Text>
          </View>
          <View style={styles.fields}>
            <TextInput
              label={copy.nameLabel}
              placeholder={copy.namePlaceholder}
              value={form.name}
              onChangeText={form.setName}
              error={form.showNameError ? copy.nameError : undefined}
            />
            <View style={styles.typeBlock}>
              <Text style={styles.typeLabel}>{copy.typeLabel}</Text>
              <View style={styles.chips}>
                {chipRows.map((row) => (
                  <View key={row.join()} style={styles.chipsRow}>
                    {row.map((category) => (
                      <ItemCategoryChip
                        key={category}
                        category={category}
                        selected={form.category === category}
                        onPress={() => form.setCategory(category)}
                      />
                    ))}
                  </View>
                ))}
              </View>
            </View>
            <TextInput
              label={copy.notesLabel}
              placeholder={copy.notesPlaceholder}
              value={form.notes}
              onChangeText={form.setNotes}
              multiline
            />
            <CompletedToggle value={form.done} onValueChange={form.setDone} />
          </View>
          {form.saveFailed ? <FormMessage message={copy.saveFailed} /> : null}
        </ScrollView>
        <View style={styles.actions}>
          <Button label={copy.submit} color="blue" onPress={form.onSubmit} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
