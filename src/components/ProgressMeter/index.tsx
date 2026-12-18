import { Text, View } from 'react-native';

import Gradient from '@/components/Gradient';
import { shadows } from '@/constants';

import { getFillPercent } from '@/utils/getFillPercent';

import { formatCount } from './progressMeter.functions';
import { styles } from './progressMeter.styles';

type ProgressMeterProps = {
  /** Number of finished entries. */
  done: number;
  /** Total entries. With 0 entries the meter shows the empty state. */
  total: number;
  label?: string;
  /** Shows dashes while the numbers are still loading. */
  loading?: boolean;
};

export default function ProgressMeter({ done, total, label = 'MISSION PROGRESS', loading = false }: ProgressMeterProps) {
  const percent = loading ? 0 : getFillPercent(done, total);
  // The count turns lime once at least one entry is done (Gardens, 0 of 1, stays muted in Figma).
  const hasProgress = !loading && done > 0;
  return (
    <View style={styles.meter}>
      <View style={styles.labels}>
        <Text style={styles.label}>{label}</Text>
        <Text style={[styles.count, hasProgress && styles.countActive]}>{formatCount(done, total, loading)}</Text>
      </View>
      <View style={styles.track}>
        {percent > 0 ? (
          <Gradient name="voltage" style={[styles.fill, shadows.glowProgress, { width: `${percent}%` }]} />
        ) : null}
      </View>
    </View>
  );
}
