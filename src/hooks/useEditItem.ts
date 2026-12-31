import { useRouter, type Href } from 'expo-router';
import { useState } from 'react';

import type { ItemCategory } from '@/constants/categories';
import { useDevState } from '@/hooks/useDevState';
import { useItem } from '@/hooks/useItem';

// The Delete item confirmation opens over the item with its id in the route.
// The typed route is cast because Metro only regenerates the route types when it starts.
export const deleteItemHref = (id: string) => `/delete-item/${id}` as Href;

// Form state and navigation for the Edit item screen. The fields start with the item's values.
// Nothing is validated or saved yet: the Logic cards change what onSubmit does, not the screen.
export function useEditItem(id: string | undefined) {
  const router = useRouter();
  const { item } = useItem(id);
  // Preview look from the DEV menu: a save that failed.
  const saveFailed = useDevState(['save-failed']) === 'save-failed';
  const [name, setName] = useState(item?.title ?? '');
  const [category, setCategory] = useState<ItemCategory | undefined>(item?.category);
  const [notes, setNotes] = useState(item?.notes ?? '');
  const [done, setDone] = useState(item?.completed ?? false);

  // This screen is always pushed from the item, so going back lands on it.
  const goBack = () => router.back();

  return {
    saveFailed,
    item,
    name,
    setName,
    category,
    setCategory,
    notes,
    setNotes,
    done,
    setDone,
    onBack: goBack,
    onSubmit: goBack,
    // Abort Mission opens the Delete item confirmation. The item is known here, since the screen redirects otherwise.
    onAbort: () => item && router.push(deleteItemHref(item.id)),
  };
}
