import { useRouter } from 'expo-router';
import { ArrowLineDown, FolderSimpleLock } from 'phosphor-react-native';
import { useRef } from 'react';
import { Pressable, ScrollView, Text, View, type ScrollViewInstance } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import BrandLockup from '@/components/BrandLockup';
import FloatingAddButton from '@/components/FloatingAddButton';
import HeroCard from '@/components/HeroCard';
import ItemCard from '@/components/ItemCard';
import ItemCategoryChip from '@/components/ItemCategoryChip';
import { colors, itemCategories, spacing } from '@/constants';
import { useItems } from '@/hooks/useItems';
import { getCompletedCount } from '@/utils/getCompletedCount';
import { getItemProgress } from '@/utils/getItemProgress';
import { sortCompletedLast } from '@/utils/sortCompletedLast';

import { addItemHref, completedCountText, copy, itemHref } from './home.functions';
import { styles } from './home.styles';

// Home, filled state. Filters, empty and loading states come with the next Home card.
export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { items } = useItems();
  const scrollRef = useRef<ScrollViewInstance>(null);
  // Where the COMPLETED label sits inside the scroll content (list top + label top).
  const listTop = useRef(0);
  const completedTop = useRef(0);

  const sorted = sortCompletedLast(items);
  const planned = sorted.filter((item) => !item.completed);
  const completed = sorted.filter((item) => item.completed);
  const { done, total } = getCompletedCount(items);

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
          <Text style={styles.tagline}>{copy.tagline}</Text>
        </View>

        <HeroCard layout="home" eyebrow={copy.heroEyebrow} title={copy.heroTitle} motto={copy.heroMotto} />

        <View style={styles.headingRow}>
          <View style={styles.headingLeft}>
            <Text style={styles.heading}>{copy.heading}</Text>
            <FolderSimpleLock size={24} color={colors.orange} weight="bold" />
          </View>
          <View style={styles.headingRight}>
            <ItemCategoryChip category="All" selected />
            {completed.length > 0 ? (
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
            ) : null}
          </View>
        </View>

        <View style={styles.chipsRow}>
          {itemCategories.map((category) => (
            <ItemCategoryChip key={category} category={category} />
          ))}
        </View>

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
      </ScrollView>

      <View pointerEvents="box-none" style={[styles.floating, { bottom: insets.bottom + spacing[6] }]}>
        <FloatingAddButton onPress={() => router.push(addItemHref)} />
      </View>
    </View>
  );
}
