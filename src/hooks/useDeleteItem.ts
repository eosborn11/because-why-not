import { useRouter } from 'expo-router';

import { useDevState } from '@/hooks/useDevState';
import { useItem } from '@/hooks/useItem';

// Navigation for the Delete item confirmation. Nothing is deleted yet:
// the Logic cards change what onConfirm does, not the screen.
export function useDeleteItem(id: string | undefined) {
  const router = useRouter();
  const { item } = useItem(id);
  // Preview look from the DEV menu: a delete that failed. The dialog stays open.
  const deleteFailed = useDevState(['delete-failed']) === 'delete-failed';

  // Abort Mission goes to Home as if the item was deleted. replace, so Back does not return to a deleted item.
  const onConfirm = () => router.replace('/home');
  // Keep item closes the confirmation and lands back on the item.
  const onKeep = () => router.back();

  return { item, deleteFailed, onConfirm, onKeep };
}
