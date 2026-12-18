import { colors } from './colors';

// Figma paint styles "Gradient/*". Angle is roughly 135 degrees everywhere (the design varies it slightly per piece).
export const gradients = {
  afterglow: [colors.pink, colors.violet],
  glacier: [colors.cyan, colors.blue],
  voltage: [colors.lime, colors.teal],
  heatwave: [colors.orange, colors.hot],
  heatwaveFlip: [colors.hot, colors.orange], // Heatwave reversed, for Events outlines on Home and item cards
  midnight: [colors.raised, colors.night],
  // Figma role variables. Named by purpose so a design change touches one line.
  headingIcon: [colors.orange, colors.hot], // role/heading-icon-start and -end
  filterChip: [colors.cyan, colors.blue], // role/filter-chip-start and -end (the "All" chips)
  skeleton: [colors.line, colors.raised],
} as const;

export type GradientName = keyof typeof gradients;

export const gradientDirection = { start: { x: 0, y: 0 }, end: { x: 1, y: 1 } } as const;

// The "Color" property on Button and FloatingAddButton in Figma: which gradient each color uses.
export const accentGradient = {
  green: 'voltage',
  blue: 'glacier',
  pink: 'afterglow',
  orange: 'heatwave',
} as const satisfies Record<string, GradientName>;

export type AccentColor = keyof typeof accentGradient;
