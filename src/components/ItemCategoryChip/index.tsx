import { Pressable, Text, View } from 'react-native';

import CategoryIcon from '@/components/CategoryIcon';
import Gradient from '@/components/Gradient';
import GradientFrame from '@/components/GradientFrame';
import { colors, radii } from '@/constants';
import { categoryStyle, type ItemCategory } from '@/constants/categories';
import { glowFor } from '@/utils/glowFor';

import { styles } from './itemCategoryChip.styles';

type ItemCategoryChipProps = {
  category: 'All' | ItemCategory;
  selected?: boolean;
  onPress?: () => void;
};

// Filter chip shown on Home. Pill shaped. Selected chips fill with the category gradient.
export default function ItemCategoryChip({ category, selected = false, onPress }: ItemCategoryChipProps) {
  const { gradient, accent } = categoryStyle(category, 'item');
  const content = (
    <>
      {category !== 'All' ? <CategoryIcon category={category} surface="item" size={13} color={selected ? colors.dark : undefined} /> : null}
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
        <View style={[glowFor(gradient, 'soft', accent), { borderRadius: radii.pill }]}>
          <Gradient name={gradient} style={[styles.chip, { borderRadius: radii.pill }]}>
            {content}
          </Gradient>
        </View>
      ) : (
        <GradientFrame border={gradient} radius={radii.pill} fill={colors.panel} innerStyle={styles.chipFramed}>
          {content}
        </GradientFrame>
      )}
    </Pressable>
  );
}
