import { useRouter } from 'expo-router';
import { useState } from 'react';

import type { ItineraryCategory } from '@/constants/categories';
import { useDevState } from '@/hooks/useDevState';
import { useItem } from '@/hooks/useItem';

// Form state and navigation for the Add itinerary entry screen. Nothing is validated or saved yet:
// the Logic cards change what onSubmit does, not the screen. No chip starts selected, as in the frame.
export function useAddEntry(itemId: string | undefined) {
  const router = useRouter();
  const { item } = useItem(itemId);
  // Preview look from the DEV menu: a save that failed.
  const saveFailed = useDevState(['save-failed']) === 'save-failed';
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ItineraryCategory | undefined>(undefined);
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [done, setDone] = useState(false);

  // This screen is always pushed from the item, so going back lands on it.
  const goBack = () => router.back();

  return {
    saveFailed,
    item,
    title,
    setTitle,
    category,
    setCategory,
    location,
    setLocation,
    notes,
    setNotes,
    done,
    setDone,
    onBack: goBack,
    onSubmit: goBack,
  };
}
