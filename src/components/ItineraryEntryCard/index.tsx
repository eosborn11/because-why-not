import { Check, PencilSimple } from 'phosphor-react-native';
import { Pressable, Text, View } from 'react-native';

import CategoryIcon from '@/components/CategoryIcon';
import GradientFrame from '@/components/GradientFrame';
import { colors } from '@/constants';
import { categoryStyle, type ItineraryCategory } from '@/constants/categories';
import { blendColors } from '@/utils/blendColors';

import { entryMetadata } from './itineraryEntryCard.functions';
import { styles } from './itineraryEntryCard.styles';

type ItineraryEntryCardProps = {
  category: ItineraryCategory;
  title: string;
  /** Position in the itinerary, starting at 1. */
  order: number;
  done?: boolean;
  onPress?: () => void;
  onEdit?: () => void;
};

// One itinerary entry inside an item. Never shown on Home.
export default function ItineraryEntryCard({ category, title, order, done = false, onPress, onEdit }: ItineraryEntryCardProps) {
  const { gradient, accent } = categoryStyle(category, 'itinerary');
  return (
    <GradientFrame border={gradient} radius={12} fill={colors.panel} innerStyle={styles.card}>
      <Pressable style={styles.main} accessibilityRole="button" accessibilityLabel={title} onPress={onPress}>
        <View style={styles.tileWrap}>
          <GradientFrame
            border={gradient}
            borderAlpha={0.35}
            radius={8}
            fill={blendColors(colors.panel, accent, 0.16)}
            innerStyle={styles.tile}
            style={styles.tileFrame}
          >
            <CategoryIcon category={category} surface="itinerary" size={17} />
          </GradientFrame>
          {done ? (
            <View style={styles.badge}>
              <Check size={9} color={colors.dark} weight="bold" />
            </View>
          ) : null}
        </View>
        <View style={styles.labels}>
          <Text style={styles.title} numberOfLines={2}>
            {title}
          </Text>
          <Text style={[styles.metadata, { color: accent }]}>{entryMetadata(order, category)}</Text>
        </View>
      </Pressable>
      <Pressable accessibilityRole="button" accessibilityLabel={`Edit ${title}`} hitSlop={12} onPress={onEdit}>
        <PencilSimple size={17} color={colors.quiet} weight="bold" />
      </Pressable>
    </GradientFrame>
  );
}
