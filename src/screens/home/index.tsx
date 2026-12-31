import { useRouter } from 'expo-router';
import { ArrowLineDown, FolderSimpleLock, User } from 'phosphor-react-native';
import { useRef, useState } from 'react';
import { Pressable, ScrollView, Text, View, type ScrollViewInstance } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import BrandLockup from '@/components/BrandLockup';
import Button from '@/components/Button';
import FloatingAddButton from '@/components/FloatingAddButton';
import FormMessage from '@/components/FormMessage';
import HeroCard from '@/components/HeroCard';
import ItemCard from '@/components/ItemCard';
import EmptyState from '@/components/EmptyState';
import ItemCategoryChip from '@/components/ItemCategoryChip';
import TerminalLoader from '@/components/TerminalLoader';
import { colors, itemCategories, spacing } from '@/constants';
import { useDevState } from '@/hooks/useDevState';
import { useItems } from '@/hooks/useItems';
import { filterByCategory, type CategoryFilter } from '@/utils/filterByCategory';
import { getCompletedCount } from '@/utils/getCompletedCount';
import { getItemProgress } from '@/utils/getItemProgress';
import { sortCompletedLast } from '@/utils/sortCompletedLast';

import { OFFLINE_ABOVE_BOTTOM, accountHref, addItemHref, completedCountText, copy, itemHref } from './home.functions';
import { accountColor, styles } from './home.styles';

// Home: filled, filtered, empty and loading states.
export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { items, status } = useItems();
  const [selected, setSelected] = useState<CategoryFilter>('All');
  const scrollRef = useRef<ScrollViewInstance>(null);
  // Where the COMPLETED label sits inside the scroll content (list top + label top).
  const listTop = useRef(0);
  const completedTop = useRef(0);

  // Preview looks from the DEV menu: the list failing to load, and being offline with the list still showing.
  const devState = useDevState(['load-failed', 'offline']);
  const failed = status === 'failed' || devState === 'load-failed';
  const offline = devState === 'offline';

  const loading = status === 'loading';
  // Tapping the chip that is already selected goes back to All.
  const toggleCategory = (category: CategoryFilter) =>
    setSelected((current) => (current === category ? 'All' : category));

  // The count and the COMPLETED section follow the chosen filter.
  // A failed load shows no items, so the count reads 0 of 0 even if the preview has sample items behind it.
  const visible = failed ? [] : filterByCategory(items, selected);
  const sorted = sortCompletedLast(visible);
  const planned = sorted.filter((item) => !item.completed);
  const completed = sorted.filter((item) => item.completed);
  const { done, total } = getCompletedCount(visible);

  const renderCard = (item: (typeof items)[number]) => (
    <ItemCard
      key={item.id}
      category={item.category}
      title={item.title}
      completed={item.completed}
      progress={getItemProgress(item.entries)}
      onPress={() => router.push(itemHref(item.id))}
    />
  );

  return (
    <View style={styles.screen}>
      <ScrollView
        ref={scrollRef}
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + spacing[2], paddingBottom: insets.bottom + spacing[12] + spacing[12] },
        ]}
      >
        <View style={styles.brandRow}>
          <BrandLockup />
          <View style={styles.editionRow}>
            <Text style={styles.tagline}>{copy.tagline}</Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Account"
              onPress={() => router.push(accountHref)}
              style={styles.accountButton}
            >
              <User size={20} color={accountColor} weight="regular" />
            </Pressable>
          </View>
        </View>

        <HeroCard layout="home" eyebrow={copy.heroEyebrow} title={copy.heroTitle} motto={copy.heroMotto} />

        <View style={styles.headingRow}>
          <View style={styles.headingLeft}>
            <Text style={styles.heading}>{copy.heading}</Text>
            <FolderSimpleLock size={24} color={colors.orange} weight="bold" />
          </View>
          <View style={styles.headingRight}>
            <ItemCategoryChip category="All" selected={selected === 'All'} onPress={() => setSelected('All')} />
            {loading ? (
              <Text style={styles.countText}>{copy.linking}</Text>
            ) : completed.length > 0 ? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={completedCountText(done, total)}
                onPress={() =>
                  scrollRef.current?.scrollTo({ y: listTop.current + completedTop.current, animated: true })
                }
                style={styles.countLink}
              >
                <Text style={styles.countText}>{completedCountText(done, total)}</Text>
                <ArrowLineDown size={10} color={colors.quiet} weight="bold" />
              </Pressable>
            ) : (
              <Text style={styles.countText}>{completedCountText(done, total)}</Text>
            )}
          </View>
        </View>

        <View style={styles.chipsRow}>
          {itemCategories.map((category) => (
            <ItemCategoryChip
              key={category}
              category={category}
              selected={selected === category}
              onPress={() => toggleCategory(category)}
            />
          ))}
        </View>

        {loading ? (
          <TerminalLoader />
        ) : failed ? (
          <View style={styles.list}>
            <EmptyState title={copy.loadFailedTitle} description={copy.loadFailedDescription} />
            {/* Try again would reload the list; for now it just reopens Home without the preview look. */}
            <Button label={copy.retry} kind="secondary" color="blue" showIcon={false} onPress={() => router.replace('/home')} />
          </View>
        ) : visible.length === 0 ? (
          <EmptyState />
        ) : (
          <View style={styles.list} onLayout={(event) => (listTop.current = event.nativeEvent.layout.y)}>
            {planned.map(renderCard)}
            {completed.length > 0 ? (
              <Text
                style={styles.completedLabel}
                onLayout={(event) => (completedTop.current = event.nativeEvent.layout.y)}
              >
                {copy.completedLabel}  /  {completed.length}
              </Text>
            ) : null}
            {completed.map(renderCard)}
          </View>
        )}
      </ScrollView>

      {offline ? (
        <View pointerEvents="none" style={[styles.offline, { bottom: insets.bottom + OFFLINE_ABOVE_BOTTOM }]}>
          <FormMessage tone="warning" message={copy.offline} />
        </View>
      ) : null}

      {loading ? (
        <View pointerEvents="none" style={[styles.hangTight, { bottom: insets.bottom + spacing[2] }]}>
          <Text style={styles.hangTightText}>{copy.hangTight}</Text>
        </View>
      ) : (
        <View pointerEvents="box-none" style={[styles.floating, { bottom: insets.bottom + spacing[6] }]}>
          <FloatingAddButton onPress={() => router.push(addItemHref)} />
        </View>
      )}
    </View>
  );
}
