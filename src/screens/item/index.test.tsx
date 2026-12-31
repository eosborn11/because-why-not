import { render, screen } from '@testing-library/react-native';

import ItemScreen from './index';

let mockState: string | undefined;

jest.mock('expo-router', () => ({
  useRouter: () => ({ back: jest.fn(), push: jest.fn() }),
  useLocalSearchParams: () => ({ id: 'kyoto', state: mockState }),
  Redirect: ({ href }: { href: string }) => {
    const { Text } = require('react-native');
    return <Text>{`redirect:${href}`}</Text>;
  },
}));
jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: ({ children }: { children: React.ReactNode }) => children,
}));

describe('ItemScreen', () => {
  beforeEach(() => {
    mockState = undefined;
  });

  it('shows no failure message normally', async () => {
    await render(<ItemScreen />);
    expect(screen.getByText('ITEM 01 / 04')).toBeTruthy();
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('shows the toggle failed message above the bottom button', async () => {
    mockState = 'toggle-failed';
    await render(<ItemScreen />);
    expect(screen.getByText("Couldn't update that entry. Try again.")).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Add to itinerary' })).toBeTruthy();
  });
});
