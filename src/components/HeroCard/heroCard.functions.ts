import { colors, type GradientName } from '@/constants';

export type HeroLayout = 'passport' | 'home' | 'item' | 'completed';
// Figma's hero card Color property. Passport, Home and Completed are Green only.
export type HeroColor = 'green' | 'cyan' | 'orange' | 'pink';

type ColorLook = { gradient: GradientName; accent: string };

const looks: Record<HeroColor, ColorLook> = {
  green: { gradient: 'voltage', accent: colors.lime },
  cyan: { gradient: 'glacier', accent: colors.cyan },
  orange: { gradient: 'heatwave', accent: colors.orange },
  pink: { gradient: 'afterglow', accent: colors.pink },
};

export function colorLook(color: HeroColor): ColorLook {
  return looks[color];
}

// Per-layout measurements from the Figma hero card variants (card is 342 wide in the design).
// glow: where the radial glow sits, as fractions of the card. art: placed from the top-right corner.
type LayoutSpec = {
  height: number;
  gap: number;
  glowOpacity: number;
  borderOpacity: number;
  glow: { x: number; y: number; radius: number };
  art: { size: number; right: number; top: number; opacity: number };
};

export const layouts: Record<HeroLayout, LayoutSpec> = {
  passport: {
    height: 196,
    gap: 8,
    glowOpacity: 0.23,
    borderOpacity: 0.4,
    glow: { x: 0.73, y: 0.44, radius: 0.55 },
    art: { size: 154, right: 6, top: 10, opacity: 1 },
  },
  home: {
    height: 166,
    gap: 6,
    glowOpacity: 0.26,
    borderOpacity: 0.4,
    glow: { x: 0.73, y: 0.44, radius: 0.55 },
    art: { size: 96, right: 6, top: 28, opacity: 1 },
  },
  item: {
    height: 185,
    gap: 8,
    glowOpacity: 0.19,
    borderOpacity: 0.43,
    glow: { x: 0.68, y: 0.42, radius: 0.49 },
    art: { size: 121, right: 3, top: 35, opacity: 0.44 },
  },
  completed: {
    height: 185,
    gap: 8,
    glowOpacity: 0.32,
    borderOpacity: 0.72,
    glow: { x: 0.68, y: 0.42, radius: 0.49 },
    art: { size: 132, right: -14, top: 25, opacity: 0.76 },
  },
};
