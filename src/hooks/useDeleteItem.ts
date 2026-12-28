import { useRouter } from 'expo-router';

import { useItem } from '@/hooks/useItem';

// Navigation for the Delete item confirmation. Nothing is deleted yet:
// the Logic cards change what onConfirm does, not the screen.
export function useDeleteItem(id: string | undefined) {
  const router = useRouter();
  const { item } = useItem(id);

  // Abort Mission goes to Home as if the item was deleted. replace, so Back does not return to a deleted item.
  const onConfirm = () => router.replace('/home');
  // Keep item closes the confirmation and lands back on the item.
  const onKeep = () => router.back();

  return { item, onConfirm, onKeep };
}
