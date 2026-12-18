// Mixes a tint color over a base color and returns a solid hex, for example a 16% pink over the card color.
// Use this instead of a see-through fill when something is drawn on top of a gradient border.
export function blendColors(base: string, tint: string, amount: number): string {
  const parse = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const [b, t] = [parse(base), parse(tint)];
  const mixed = b.map((channel, i) => Math.round(channel + (t[i] - channel) * amount));
  return `#${mixed.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}
