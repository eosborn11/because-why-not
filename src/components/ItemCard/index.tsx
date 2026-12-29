import { CaretRight, Stamp } from 'phosphor-react-native';
import { Pressable, Text, View } from 'react-native';

import CategoryIcon from '@/components/CategoryIcon';
import Gradient from '@/components/Gradient';
import GradientFrame from '@/components/GradientFrame';
import { colors, radii, shadows } from '@/constants';
import { categoryStyle, type ItemCategory } from '@/constants/categories';
import { getFillPercent } from '@/utils/getFillPercent';
import { blendColors } from '@/utils/blendColors';

import { metadataText } from './itemCard.functions';
import { styles } from './itemCard.styles';

type ItemCardProps = {
  category: ItemCategory;
  title: string;
  completed?: boolean;
  /** Itinerary progress. Leave out for items with no itinerary. */
  progress?: { done: number; total: number };
  onPress?: () => void;
};

// One bucket list item on Home. Planned items show a chevron, completed ones a check.
export default function ItemCard({ category, title, completed = false, progress, onPress }: ItemCardProps) {
  const { gradient, accent: categoryAccent } = categoryStyle(category, 'item');
  const accent = completed ? colors.lime : categoryAccent;
  const percent = progress ? getFillPercent(progress.done, progress.total) : 0;

  return (
    <Pressable accessibilityRole="button" accessibilityLabel={title} onPress={onPress}>
      <GradientFrame
        border={completed ? 'voltage' : gradient}
        radius={radii.button}
        fill={completed ? colors.raised : colors.panel}
        glow={completed ? shadows.glowCompleted : undefined}
        innerStyle={styles.card}
      >
        <GradientFrame
          border={gradient}
          borderAlpha={0.35}
          radius={radii.tile}
          fill={blendColors(completed ? colors.raised : colors.panel, categoryAccent, 0.16)}
          innerStyle={styles.tile}
          style={styles.tileFrame}
        >
          <CategoryIcon category={category} size={22} />
        </GradientFrame>
        <View style={styles.labels}>
          <Text style={styles.title} numberOfLines={2}>
            {title}
          </Text>
          <Text style={[styles.metadata, { color: accent }]}>{metadataText(category, completed)}</Text>
          {progress ? (
            <View style={styles.progress}>
              <View style={styles.track}>
                {percent > 0 ? (
                  <Gradient name={completed ? 'voltage' : gradient} style={[styles.fill, { width: `${percent}%` }]} />
                ) : null}
              </View>
              <Text style={[styles.count, { color: accent }]}>
                {progress.done} / {progress.total}
              </Text>
            </View>
          ) : null}
        </View>
        {completed ? (
          <Stamp size={18} color={colors.lime} weight="bold" />
        ) : (
          <CaretRight size={18} color={colors.quiet} weight="bold" />
        )}
      </GradientFrame>
    </Pressable>
  );
}
