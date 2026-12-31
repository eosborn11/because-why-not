import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';
import { PencilSimple } from 'phosphor-react-native';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BackAndTitleBar from '@/components/BackAndTitleBar';
import Button from '@/components/Button';
import EmptyState from '@/components/EmptyState';
import FormMessage from '@/components/FormMessage';
import HeroCard from '@/components/HeroCard';
import ItineraryCategoryChip from '@/components/ItineraryCategoryChip';
import ItineraryEntryCard from '@/components/ItineraryEntryCard';
import ProgressMeter from '@/components/ProgressMeter';
import { colors } from '@/constants';
import { useDevState } from '@/hooks/useDevState';
import { useItem } from '@/hooks/useItem';
import { getItemProgress } from '@/utils/getItemProgress';

import {
  addEntryHref,
  copy,
  editEntryHref,
  editItemHref,
  filterEntries,
  heroColorFor,
  itemPositionLabel,
  itineraryCopy,
  itineraryFilters,
  splitTitle,
  stopCountLabel,
  type ItineraryFilter,
} from './item.functions';
import { styles } from './item.styles';

// The Item screen: back bar, hero, progress, field notes and the itinerary.
export default function ItemScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { item, index, total } = useItem(id);
  // Preview look from the DEV menu: marking an entry done failed and went back.
  const toggleFailed = useDevState(['toggle-failed']) === 'toggle-failed';
  const [filter, setFilter] = useState<ItineraryFilter>('All');

  // No frame shows an unknown id, so it just goes back to Home.
  if (!item) return <Redirect href="/home" />;

  const progress = getItemProgress(item.entries) ?? { done: 0, total: 0 };
  const [firstLine, secondLine] = splitTitle(item.title);

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <View style={styles.navRow}>
          <BackAndTitleBar label={itemPositionLabel(index, total)} onBack={() => router.back()} />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={copy.edit}
            onPress={() => router.push(editItemHref(item.id))}
            style={styles.editButton}
          >
            <PencilSimple size={16} color={colors.cyan} weight="bold" />
            <Text style={styles.editLabel}>{copy.edit}</Text>
          </Pressable>
        </View>

        {item.completed ? (
          <HeroCard
            layout="completed"
            category={item.category}
            status={copy.completedStatus}
            title={firstLine}
            accentTitle={secondLine}
            motto={copy.completedMotto}
          />
        ) : (
          <HeroCard
            layout="item"
            color={heroColorFor(item.category)}
            category={item.category}
            status={copy.plannedStatus}
            title={`${firstLine}\n${secondLine}`}
            motto={copy.plannedMotto}
          />
        )}

        <ProgressMeter done={progress.done} total={progress.total} label={copy.progressLabel} />

        <View style={styles.notes}>
          <Text style={styles.notesHeading}>{copy.notesHeading}</Text>
          <Text style={styles.notesBody}>{item.notes}</Text>
        </View>

        {/* Figma keeps this section's own 8px gap between the heading, chips and entries. */}
        <View style={styles.itinerary}>
          <View style={styles.itineraryHeader}>
            <Text style={styles.itineraryHeading}>{itineraryCopy.heading}</Text>
            <Text style={styles.stopCount}>{stopCountLabel(item.entries.length)}</Text>
          </View>

          {item.entries.length === 0 ? (
            <EmptyState title={itineraryCopy.emptyTitle} description={itineraryCopy.emptyDescription} />
          ) : (
            <>
              <View style={styles.chipsRow}>
                {itineraryFilters.map((category) => (
                  <ItineraryCategoryChip
                    key={category}
                    category={category}
                    selected={filter === category}
                    onPress={() => setFilter(category)}
                  />
                ))}
              </View>
              <View style={styles.entries}>
                {filterEntries(item.entries, filter).map(({ entry, order }) => (
                  <ItineraryEntryCard
                    key={entry.id}
                    category={entry.category}
                    title={entry.title}
                    order={order}
                    done={entry.done}
                    onEdit={() => router.push(editEntryHref(entry.id))}
                  />
                ))}
              </View>
            </>
          )}
        </View>
      </ScrollView>

      <View style={styles.actions}>
        {toggleFailed ? (
          <View style={styles.toggleError}>
            <FormMessage floating message={copy.toggleFailed} />
          </View>
        ) : null}
        <Button
          label={itineraryCopy.addButton}
          kind="secondary"
          color="blue"
          onPress={() => router.push(addEntryHref(item.id))}
        />
      </View>
    </SafeAreaView>
  );
}
