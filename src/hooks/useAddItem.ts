import { useRouter } from 'expo-router';
import { useState } from 'react';

import type { ItemCategory } from '@/constants/categories';

// Form state and navigation for the Add item screen. Nothing is saved yet: the Logic cards change what
// the submit does, not the screen. No chip starts selected, as in the frame.
export function useAddItem() {
  const router = useRouter();
  const [name, setNameValue] = useState('');
  const [category, setCategory] = useState<ItemCategory | undefined>(undefined);
  const [notes, setNotes] = useState('');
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

  return { name, setName, showNameError, category, setCategory, notes, setNotes, done, setDone, onBack: goBack, onSubmit };
}
