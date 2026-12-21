// Colors from the Figma design system (variables "01 · Color"): saturated neon on a dark base.
export const colors = {
  // semantic (dark theme only)
  night: '#0D0B19', // screen background
  panel: '#171329', // cards and inputs
  raised: '#211938', // raised surfaces
  line: '#393052', // borders
  ink: '#FCF7FF', // main text
  muted: '#BEB3D0', // secondary text
  quiet: '#A99DBF', // quiet text
  dark: '#180B25', // text on bright gradients
  error: '#FF6B7A',
  terminal: '#05050A', // fill of the Home loading terminal

  // neon
  pink: '#FF4FD8',
  violet: '#9D5CFF',
  cyan: '#1EF0FF',
  blue: '#3D7BFF',
  lime: '#B6FF1A',
  teal: '#14F0B0',
  orange: '#FF8A1F',
  hot: '#FF1F9E',
  gold: '#FFD41F',
  lilac: '#BE9BFF',
} as const;

export type ColorName = keyof typeof colors;
