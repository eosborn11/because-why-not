import { fireEvent, render, screen } from '@testing-library/react-native';

import { sampleItems } from '@/constants/sample-data';
import { useItems } from '@/hooks/useItems';

import HomeScreen from './index';

const mockPush = jest.fn();
const mockReplace = jest.fn();
let mockParams: { state?: string } = {};
jest.mock('expo-router', () => ({
  useRouter: () => ({ push: mockPush, replace: mockReplace }),
  useLocalSearchParams: () => mockParams,
}));
jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));
jest.mock('@/hooks/useItems');

const mockUseItems = jest.mocked(useItems);

describe('HomeScreen', () => {
  beforeEach(() => {
    mockPush.mockClear();
    mockReplace.mockClear();
    mockParams = {};
  });

  it('shows the load failed look with a Try again button', async () => {
    mockParams = { state: 'load-failed' };
    mockUseItems.mockReturnValue({ items: sampleItems, status: 'ready' });
    await render(<HomeScreen />);
    expect(screen.getByText("Couldn't load your missions.")).toBeTruthy();
    expect(screen.queryByText('See Kyoto in spring')).toBeNull();
    expect(screen.queryByText('1 of 4 completed')).toBeNull();
    expect(screen.getByText('Check your connection and try again.')).toBeTruthy();
    expect(screen.getByText('0 of 0 completed')).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: 'Try again' }));
    expect(mockReplace).toHaveBeenCalledWith('/home');
  });

  it('shows the load failed look when the list status is failed', async () => {
    mockUseItems.mockReturnValue({ items: [], status: 'failed' });
    await render(<HomeScreen />);
    expect(screen.getByText("Couldn't load your missions.")).toBeTruthy();
  });

  it('shows the offline message over the list and keeps the items', async () => {
    mockParams = { state: 'offline' };
    mockUseItems.mockReturnValue({ items: sampleItems, status: 'ready' });
    await render(<HomeScreen />);
    expect(screen.getByText("You're offline. Changes can't be saved right now.")).toBeTruthy();
    expect(screen.getByText('See Kyoto in spring')).toBeTruthy();
  });

  it('shows no failure message normally', async () => {
    mockUseItems.mockReturnValue({ items: sampleItems, status: 'ready' });
    await render(<HomeScreen />);
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('shows the two-line tagline and opens Account from the person button', async () => {
    mockUseItems.mockReturnValue({ items: sampleItems, status: 'ready' });
    await render(<HomeScreen />);
    expect(screen.getByText('EXCUSE?\nDO IT ANYWAY!')).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: 'Account' }));
    expect(mockPush).toHaveBeenCalledWith('/account');
  });

  it('shows all items and the full count when ready', async () => {
    mockUseItems.mockReturnValue({ items: sampleItems, status: 'ready' });
    await render(<HomeScreen />);
    expect(screen.getByText('See Kyoto in spring')).toBeTruthy();
    expect(screen.getByText('Take a hot-air balloon ride')).toBeTruthy();
    expect(screen.getByText('1 of 4 completed')).toBeTruthy();
  });

  it('filters the list and the count when a category chip is tapped, and goes back to All on a second tap', async () => {
    mockUseItems.mockReturnValue({ items: sampleItems, status: 'ready' });
    await render(<HomeScreen />);
    // The chip row has Places once; the header has the All chip.
    await fireEvent.press(screen.getByRole('button', { name: 'Places' }));
    expect(screen.getByText('See Kyoto in spring')).toBeTruthy();
    expect(screen.queryByText('Take a hot-air balloon ride')).toBeNull();
    expect(screen.getByText('0 of 1 completed')).toBeTruthy();

    await fireEvent.press(screen.getByRole('button', { name: 'Places' }));
    expect(screen.getByText('Take a hot-air balloon ride')).toBeTruthy();
  });

  it('shows the empty state and 0 of 0 when there are no items', async () => {
    mockUseItems.mockReturnValue({ items: [], status: 'empty' });
    await render(<HomeScreen />);
    expect(screen.getByText('The possibilities are endless.')).toBeTruthy();
    expect(screen.getByText('0 of 0 completed')).toBeTruthy();
  });

  it('shows the empty state when a category has no items', async () => {
    mockUseItems.mockReturnValue({ items: sampleItems.filter((item) => item.category !== 'Events'), status: 'ready' });
    await render(<HomeScreen />);
    await fireEvent.press(screen.getByRole('button', { name: 'Events' }));
    expect(screen.getByText('The possibilities are endless.')).toBeTruthy();
  });

  it('shows the terminal, LINKING and Hang tight while loading', async () => {
    mockUseItems.mockReturnValue({ items: [], status: 'loading' });
    await render(<HomeScreen />);
    expect(screen.getByText('> DECRYPTING YOUR LIST…')).toBeTruthy();
    expect(screen.getByText('LINKING')).toBeTruthy();
    expect(screen.getByText('Hang tight, agent.')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Add item' })).toBeNull();
  });
});
