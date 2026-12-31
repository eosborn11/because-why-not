import { FileMinus } from 'phosphor-react-native';
import { Text, View } from 'react-native';

import Button from '@/components/Button';
import { colors } from '@/constants';
import { useDeleteAccount } from '@/hooks/useDeleteAccount';
import AccountScreen from '@/screens/account';
// Same dialog look as Delete item, so its styles are reused instead of copied.
import { styles } from '@/screens/delete-item/deleteItem.styles';

import { copy } from './deleteAccount.functions';

// The Delete account confirmation. Figma draws it over the Account screen, so Account is rendered
// underneath and a dark scrim and the dialog sit on top.
export default function DeleteAccountScreen() {
  const { onConfirm, onKeep } = useDeleteAccount();

  return (
    <>
      {/* The screen underneath is hidden from screen readers while the dialog is open. */}
      <View style={styles.under} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
        <AccountScreen />
      </View>
      <View style={styles.scrim} accessibilityViewIsModal>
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
      </View>
    </>
  );
}
