import { Redirect, useLocalSearchParams } from 'expo-router';
import { FileMinus } from 'phosphor-react-native';
import { Text, View } from 'react-native';

import Button from '@/components/Button';
import FormMessage from '@/components/FormMessage';
import { colors } from '@/constants';
import { useDeleteItem } from '@/hooks/useDeleteItem';
import ItemScreen from '@/screens/item';

import { copy } from './deleteItem.functions';
import { styles } from './deleteItem.styles';

// The Delete item confirmation. The route is /delete-item/<item id>. Figma draws it over the Item screen, so the
// item is rendered underneath (it reads the same id) and a dark scrim and the dialog sit on top.
export default function DeleteItemScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { item, deleteFailed, onConfirm, onKeep } = useDeleteItem(id);

  // No frame shows an unknown id, so it just goes back to Home like the Item screen does.
  if (!item) return <Redirect href="/home" />;

  return (
    <>
      {/* The item underneath is hidden from screen readers while the dialog is open. */}
      <View style={styles.under} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
        <ItemScreen />
      </View>
      <View style={styles.scrim} accessibilityViewIsModal>
        {/* The failure message sits just under the dialog without moving it. */}
        <View style={styles.dialogWrap}>
          <View style={styles.dialog}>
            <View style={styles.symbol}>
              <FileMinus size={22} color={colors.error} weight="bold" />
            </View>
            <View style={styles.copy}>
              <Text style={styles.eyebrow}>{copy.eyebrow}</Text>
              <Text style={styles.title}>{copy.title}</Text>
              <Text style={styles.body}>{copy.body}</Text>
            </View>
            <View style={styles.actions}>
              <Button label={copy.confirm} kind="danger" onPress={onConfirm} />
              <Button label={copy.keep} kind="secondary" color="blue" showIcon={false} onPress={onKeep} />
            </View>
          </View>
          {deleteFailed ? (
            <View style={styles.deleteError}>
              <FormMessage floating message={copy.deleteFailed} />
            </View>
          ) : null}
        </View>
      </View>
    </>
  );
}
