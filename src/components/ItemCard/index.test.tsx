import { fireEvent, render, screen } from '@testing-library/react-native';

import { colors } from '@/constants';

import ItemCard from './index';

describe('ItemCard', () => {
  it('shows the title and the category line', async () => {
    await render(<ItemCard category="Places" title="See Kyoto in spring" />);
    expect(screen.getByText('See Kyoto in spring')).toBeTruthy();
    expect(screen.getByText('PLACES')).toBeTruthy();
  });

  it('shows progress when it is given', async () => {
    await render(<ItemCard category="Places" title="See Kyoto in spring" progress={{ done: 1, total: 3 }} />);
    expect(screen.getByText('1 / 3')).toBeTruthy();
  });

  it('colors the count with the category accent', async () => {
    await render(<ItemCard category="Places" title="See Kyoto" progress={{ done: 1, total: 3 }} />);
    expect(screen.getByText('1 / 3')).toHaveStyle({ color: colors.cyan });
  });

  it('colors the count lime once completed', async () => {
    await render(<ItemCard category="Events" title="Concert" completed progress={{ done: 2, total: 2 }} />);
    expect(screen.getByText('2 / 2')).toHaveStyle({ color: colors.lime });
  });

  it('spaces the completed line with double spaces', async () => {
    await render(<ItemCard category="Experiences" title="Balloon ride" completed />);
    expect(screen.getByText('EXPERIENCES  /  COMPLETED  ✦')).toBeTruthy();
  });

  it('calls onPress when tapped', async () => {
    const onPress = jest.fn();
    await render(<ItemCard category="Places" title="See Kyoto in spring" onPress={onPress} />);
    await fireEvent.press(screen.getByRole('button'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
