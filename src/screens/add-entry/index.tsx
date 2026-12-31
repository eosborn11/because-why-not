import { Redirect, useLocalSearchParams } from 'expo-router';
import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BackAndTitleBar from '@/components/BackAndTitleBar';
import Button from '@/components/Button';
import CompletedToggle from '@/components/CompletedToggle';
import FormMessage from '@/components/FormMessage';
import ItineraryCategoryChip from '@/components/ItineraryCategoryChip';
import TextInput from '@/components/TextInput';
import { useAddEntry } from '@/hooks/useAddEntry';

import { chipRows, copy } from './addEntry.functions';
import { styles } from './addEntry.styles';

// The Add itinerary entry form. The route is /add-entry/<item id>; Back and "Add to itinerary" both return to the item.
export default function AddEntryScreen() {
  const { itemId } = useLocalSearchParams<{ itemId: string }>();
  const form = useAddEntry(itemId);

  // No frame shows an unknown item, so send it home the way the Item screen does.
  if (!form.item) return <Redirect href="/home" />;

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      {/* Lifts the form and the button above the keyboard on iOS; Android resizes the window itself. */}
      <KeyboardAvoidingView style={styles.keyboard} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent} keyboardShouldPersistTaps="handled">
          <BackAndTitleBar label={copy.backLabel} onBack={form.onBack} />
          <View style={styles.heading}>
            <Text style={styles.eyebrow}>{copy.eyebrow}</Text>
            <Text style={styles.title}>{copy.title}</Text>
            <Text style={styles.subtitle}>{copy.subtitle}</Text>
          </View>
          <View style={styles.parent}>
            <Text style={styles.parentLabel}>{copy.parentLabel}</Text>
            <Text style={styles.parentTitle}>{form.item.title}</Text>
          </View>
          <View style={styles.fields}>
            <TextInput
              label={copy.titleLabel}
              placeholder={copy.titlePlaceholder}
              value={form.title}
              onChangeText={form.setTitle}
            />
            <View style={styles.categoryBlock}>
              <Text style={styles.categoryLabel}>{copy.categoryLabel}</Text>
              <View style={styles.chips}>
                {chipRows.map((row) => (
                  <View key={row.join()} style={styles.chipsRow}>
                    {row.map((category) => (
                      <ItineraryCategoryChip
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
              label={copy.locationLabel}
              placeholder={copy.locationPlaceholder}
              value={form.location}
              onChangeText={form.setLocation}
            />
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
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
