import { useRouter } from 'expo-router';
import { useState } from 'react';

import type { ItemCategory } from '@/constants/categories';
import { useDevState } from '@/hooks/useDevState';

// Form state and navigation for the Add item screen. Nothing is saved yet: the Logic cards change what
// the submit does, not the screen. No chip starts selected, as in the frame.
export function useAddItem() {
  const router = useRouter();
  // Preview look from the DEV menu: a save that failed. The frame shows the form still filled in.
  const saveFailed = useDevState(['save-failed']) === 'save-failed';
  const [name, setNameValue] = useState(saveFailed ? 'See Kyoto in spring' : '');
  const [category, setCategory] = useState<ItemCategory | undefined>(undefined);
  const [notes, setNotes] = useState(saveFailed ? 'Cherry blossom season, the Philosopher’s Path.' : '');
  const [done, setDone] = useState(false);
  const [showNameError, setShowNameError] = useState(false);

  // Home opens this screen, so going back lands on Home.
  const goBack = () => router.back();

  // Typing a name clears the error.
  const setName = (value: string) => {
    setNameValue(value);
    if (value.trim()) setShowNameError(false);
  };

  // A blank name shows the validation state; otherwise it goes back to Home as if it saved.
  const onSubmit = () => {
    if (!name.trim()) {
      setShowNameError(true);
      return;
    }
    goBack();
  };

  return { saveFailed, name, setName, showNameError, category, setCategory, notes, setNotes, done, setDone, onBack: goBack, onSubmit };
}
