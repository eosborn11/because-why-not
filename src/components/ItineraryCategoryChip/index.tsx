import { Pressable, Text } from 'react-native';

import CategoryIcon from '@/components/CategoryIcon';
import Gradient from '@/components/Gradient';
import GradientFrame from '@/components/GradientFrame';
import { colors, radii } from '@/constants';
import { categoryStyle, type ItineraryCategory } from '@/constants/categories';
import { glowFor } from '@/utils/glowFor';

import { styles } from './itineraryCategoryChip.styles';

type ItineraryCategoryChipProps = {
  category: 'All' | ItineraryCategory;
  selected?: boolean;
  onPress?: () => void;
};

// Filter chip shown inside an item's itinerary. Squarer and smaller than the Home chip.
export default function ItineraryCategoryChip({ category, selected = false, onPress }: ItineraryCategoryChipProps) {
  const { gradient } = categoryStyle(category, 'itinerary');
  const content = (
    <>
      {category !== 'All' ? <CategoryIcon category={category} surface="itinerary" size={13} color={selected ? colors.dark : undefined} /> : null}
      <Text style={[styles.label, selected && styles.labelSelected]}>{category}</Text>
    </>
  );

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={category}
      accessibilityState={{ selected }}
      onPress={onPress}
      style={styles.pressable}
    >
      {selected ? (
        <Gradient name={gradient} style={[styles.chip, glowFor(gradient), { borderRadius: radii.chipSquare }]}>
          {content}
        </Gradient>
      ) : (
        <GradientFrame border={gradient} radius={radii.chipSquare} fill={colors.night} innerStyle={styles.chip}>
          {content}
        </GradientFrame>
      )}
    </Pressable>
  );
}
