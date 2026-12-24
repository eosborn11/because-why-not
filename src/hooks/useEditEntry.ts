import { useRouter } from 'expo-router';
import { useState } from 'react';

import type { ItineraryCategory } from '@/constants/categories';
import { useEntry } from '@/hooks/useEntry';

// Form state and navigation for the Edit itinerary entry screen. The fields start with the entry's values.
// Nothing is validated or saved yet: the Logic cards change what onSubmit does, not the screen.
export function useEditEntry(entryId: string | undefined) {
  const router = useRouter();
  const { entry, item } = useEntry(entryId);
  const [title, setTitle] = useState(entry?.title ?? '');
  const [category, setCategory] = useState<ItineraryCategory | undefined>(entry?.category);
  const [location, setLocation] = useState(entry?.location ?? '');
  const [notes, setNotes] = useState(entry?.notes ?? '');
  const [done, setDone] = useState(entry?.done ?? false);

  // This screen is always pushed from the item, so going back lands on it.
  const goBack = () => router.back();

  return {
    entry,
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
