import { Redirect, useLocalSearchParams } from 'expo-router';
import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BackAndTitleBar from '@/components/BackAndTitleBar';
import Button from '@/components/Button';
import CompletedToggle from '@/components/CompletedToggle';
import FormMessage from '@/components/FormMessage';
import ItemCategoryChip from '@/components/ItemCategoryChip';
import TextInput from '@/components/TextInput';
import { useEditItem } from '@/hooks/useEditItem';

import { chipRows, copy } from './editItem.functions';
import { styles } from './editItem.styles';

// The Edit item form. The route is /edit-item/<item id>; Back and "Save changes" both return to the item,
// and "Abort Mission" opens the Delete item confirmation.
export default function EditItemScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const form = useEditItem(id);

  // No frame shows an unknown item, so send it home the way the Item screen does.
  if (!form.item) return <Redirect href="/home" />;

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      {/* Lifts the form and the buttons above the keyboard on iOS; Android resizes the window itself. */}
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
          <Button label={copy.submit} onPress={form.onSubmit} />
          <Button label={copy.abort} kind="danger" onPress={form.onAbort} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
