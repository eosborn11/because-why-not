import { useLocalSearchParams } from 'expo-router';

// Preview only. The DEV menu opens a screen with ?state=<name> to show one of its failure looks, because
// nothing can really fail yet. It returns the name only when it is one the screen lists, and never in a
// release build. The Logic cards replace this with real results.
export function useDevState<T extends string>(allowed: readonly T[]): T | undefined {
  const { state } = useLocalSearchParams<{ state?: string }>();
  return __DEV__ ? allowed.find((value) => value === state) : undefined;
}
