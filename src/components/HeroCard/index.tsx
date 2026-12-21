import { Text, View } from 'react-native';

import HeroArtworkOutline from '@/components/HeroArtworkOutline';
import GradientText from '@/components/GradientText';
import HeroBackground from '@/components/HeroBackground';
import ItemCategoryChip from '@/components/ItemCategoryChip';
import OrbitArtwork from '@/components/OrbitArtwork';
import { colors, radii, type ItemCategory } from '@/constants';

import { colorLook, layouts, type HeroColor, type HeroLayout } from './heroCard.functions';
import { styles } from './heroCard.styles';

type HeroCardProps = {
  layout: HeroLayout;
  /** Green for Passport, Home and Completed. Item cards can be cyan, green, orange or pink. */
  color?: HeroColor;
  /** Small mono line above the title (Passport and Home). */
  eyebrow?: string;
  title: string;
  /** Second title line in the accent color (Passport: "happen."; Completed: the last words). */
  accentTitle?: string;
  /** Mono line under the title. */
  motto: string;
  /** Item and Completed only: the category chip and the status text beside it. */
  category?: ItemCategory;
  status?: string;
};

// The big card at the top of Sign up, Home, and the Item screen. One component, four layouts.
export default function HeroCard({
  layout,
  color = 'green',
  eyebrow,
  title,
  accentTitle,
  motto,
  category,
  status,
}: HeroCardProps) {
  const spec = layouts[layout];
  const look = colorLook(layout === 'completed' ? 'green' : color);
  const isItemLayout = layout === 'item' || layout === 'completed';
  const glow = layout === 'completed' ? { shadowColor: colors.lime, shadowOpacity: 0.22, shadowRadius: 11, shadowOffset: { width: 0, height: 0 }, elevation: 3 } : undefined;

  return (
    <View style={[styles.shell, glow, { backgroundColor: colors.panel }]}>
      <View style={[styles.clip, { height: spec.height, gap: spec.gap }]}>
        <HeroBackground
          border={look.gradient}
          borderOpacity={spec.borderOpacity}
          glowColor={layout === 'passport' || layout === 'home' ? colors.lime : look.accent}
          glowOpacity={spec.glowOpacity}
          glow={spec.glow}
          radius={radii.pill}
        />
        <View
          pointerEvents="none"
          style={[styles.art, { right: spec.art.right, top: spec.art.top, opacity: spec.art.opacity }]}
        >
          {layout === 'home' ? <HeroArtworkOutline size={spec.art.size} /> : <OrbitArtwork size={spec.art.size} />}
        </View>

        {isItemLayout ? (
          <View style={styles.statusRow}>
            {category ? <ItemCategoryChip category={category} /> : null}
            {status ? <Text style={[styles.tag, { color: look.accent }]}>{status}</Text> : null}
          </View>
        ) : eyebrow ? (
          <Text style={styles.eyebrow}>{eyebrow}</Text>
        ) : null}

        <View>
          <Text style={styles.title} numberOfLines={isItemLayout ? 2 : undefined}>
            {title}
          </Text>
          {accentTitle ? (
            // Completed cards fill the accent line with the lime-to-teal gradient (Figma 2:593); the others stay one color.
            layout === 'completed' ? (
              <GradientText gradient="voltage">{accentTitle}</GradientText>
            ) : (
              <Text style={[styles.titleAccent, { color: look.accent }]}>{accentTitle}</Text>
            )
          ) : null}
        </View>

        <Text
          style={
            layout === 'home'
              ? styles.homeMotto
              : layout === 'passport'
                ? styles.passportMotto
                : [styles.tag, { color: look.accent }]
          }
        >
          {motto}
        </Text>
      </View>
    </View>
  );
}
