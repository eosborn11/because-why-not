import { ArrowRight, FileMinus, Plus } from 'phosphor-react-native';

import { accentGradient, colors, gradients, type AccentColor } from '@/constants';

export type ButtonKind = 'primary' | 'secondary' | 'text' | 'danger';

// Dark text on the gradient fill. Secondary and text buttons take the color of their gradient. Danger is always the error color.
export function labelColor(kind: ButtonKind, color: AccentColor): string {
  if (kind === 'primary') return colors.dark;
  if (kind === 'danger') return colors.error;
  return gradients[accentGradient[color]][0];
}

const icons = { primary: ArrowRight, secondary: Plus, text: ArrowRight, danger: FileMinus } as const;

export function ButtonIcon({ kind, color }: { kind: ButtonKind; color: string }) {
  const Icon = icons[kind];
  return <Icon size={17} color={color} weight="bold" />;
}
