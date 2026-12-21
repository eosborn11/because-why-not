import { render, screen } from '@testing-library/react-native';
import { StyleSheet } from 'react-native';

import { colors } from '@/constants';

import ProgressMeter from './index';

const countColor = () => StyleSheet.flatten(screen.getByText(/done$/).props.style).color;

describe('ProgressMeter', () => {
  it('shows the count', async () => {
    await render(<ProgressMeter done={1} total={3} />);
    expect(screen.getByText('01 / 03 done')).toBeTruthy();
  });

  it('colors the count lime once an entry is done', async () => {
    await render(<ProgressMeter done={1} total={3} />);
    expect(countColor()).toBe(colors.lime);
  });

  it('keeps the count muted while nothing is done', async () => {
    await render(<ProgressMeter done={0} total={1} />);
    expect(countColor()).not.toBe(colors.lime);
  });
});
