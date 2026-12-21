import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';
import { PencilSimple } from 'phosphor-react-native';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BackAndTitleBar from '@/components/BackAndTitleBar';
import HeroCard from '@/components/HeroCard';
import ProgressMeter from '@/components/ProgressMeter';
import { colors } from '@/constants';
import { useItem } from '@/hooks/useItem';
import { getItemProgress } from '@/utils/getItemProgress';

import { copy, editItemHref, heroColorFor, itemPositionLabel, splitTitle } from './item.functions';
import { styles } from './item.styles';

// The top of the Item screen: back bar, hero, progress and field notes.
// The itinerary list below comes with the next Item card.
export default function ItemScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { item, index, total } = useItem(id);

  // No frame shows an unknown id, so it just goes back to Home.
  if (!item) return <Redirect href="/home" />;

  const progress = getItemProgress(item.entries) ?? { done: 0, total: 0 };
  const [firstLine, secondLine] = splitTitle(item.title);

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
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
      </ScrollView>
    </SafeAreaView>
  );
}
