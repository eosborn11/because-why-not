import { fireEvent, render, screen } from '@testing-library/react-native';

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

  it('calls onPress when tapped', async () => {
    const onPress = jest.fn();
    await render(<ItemCard category="Places" title="See Kyoto in spring" onPress={onPress} />);
    await fireEvent.press(screen.getByRole('button'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
