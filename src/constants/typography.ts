import { fontFamily } from './fonts';

// Type scale from Figma (size/line, letter spacing in px).
export const typography = {
  hero: { fontFamily: fontFamily.display, fontSize: 56, lineHeight: 52, letterSpacing: -3 },
  title: { fontFamily: fontFamily.display, fontSize: 40, lineHeight: 42, letterSpacing: -2 },
  h2: { fontFamily: fontFamily.display, fontSize: 28, lineHeight: 32, letterSpacing: -1 },
  h3: { fontFamily: fontFamily.display, fontSize: 22, lineHeight: 26, letterSpacing: -0.6 },
  card: { fontFamily: fontFamily.display, fontSize: 17, lineHeight: 22, letterSpacing: -0.25 },
  body: { fontFamily: fontFamily.regular, fontSize: 14, lineHeight: 21, letterSpacing: 0 },
  button: { fontFamily: fontFamily.bold, fontSize: 14, lineHeight: 20, letterSpacing: 0 },
  small: { fontFamily: fontFamily.regular, fontSize: 12, lineHeight: 17, letterSpacing: 0 },
  tag: { fontFamily: fontFamily.mono, fontSize: 10, lineHeight: 15, letterSpacing: 0.8 },
  terminal: { fontFamily: fontFamily.monoRegular, fontSize: 12, lineHeight: 18, letterSpacing: 0 },
  micro: { fontFamily: fontFamily.mono, fontSize: 9, lineHeight: 13, letterSpacing: 0.65 },
} as const;

export type TypographyName = keyof typeof typography;
