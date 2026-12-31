import { fireEvent, render, screen } from '@testing-library/react-native';

import EditEntryScreen from './index';

const mockBack = jest.fn();
let mockEntryId = 'kyoto-2';
let mockState: string | undefined;

jest.mock('expo-router', () => ({
  useRouter: () => ({ back: mockBack }),
  useLocalSearchParams: () => ({ entryId: mockEntryId, state: mockState }),
  Redirect: ({ href }: { href: string }) => {
    const { Text } = require('react-native');
    return <Text>{`redirect:${href}`}</Text>;
  },
}));
jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: ({ children }: { children: React.ReactNode }) => children,
}));

describe('EditEntryScreen', () => {
  beforeEach(() => {
    mockBack.mockClear();
    mockEntryId = 'kyoto-2';
  });

  it('shows the form copy and the parent item title', async () => {
    await render(<EditEntryScreen />);
    expect(screen.getByText('Edit itinerary entry')).toBeTruthy();
    expect(screen.getByText('Fine-tune this stop before you go.')).toBeTruthy();
    expect(screen.getByText('ITINERARY FOR')).toBeTruthy();
    expect(screen.getByText('See Kyoto in spring')).toBeTruthy();
  });

  it('starts with the entry values filled in', async () => {
    await render(<EditEntryScreen />);
    expect(screen.getByDisplayValue('Nishiki Market')).toBeTruthy();
    expect(screen.getByDisplayValue('https://www.kyoto-nishiki.or.jp/')).toBeTruthy();
    expect(screen.getByDisplayValue('Go hungry. Try the tamagoyaki.')).toBeTruthy();
  });

  it('starts with the entry category selected and the toggle off', async () => {
    await render(<EditEntryScreen />);
    expect(screen.getByRole('button', { name: 'Dining' }).props.accessibilityState.selected).toBe(true);
    expect(screen.getByRole('button', { name: 'Places' }).props.accessibilityState.selected).toBe(false);
    expect(screen.getByRole('switch', { name: 'Mission Accomplished' }).props.accessibilityState.checked).toBe(false);
  });

  it('lets the category change', async () => {
    await render(<EditEntryScreen />);
    await fireEvent.press(screen.getByRole('button', { name: 'Places' }));
    expect(screen.getByRole('button', { name: 'Places' }).props.accessibilityState.selected).toBe(true);
    expect(screen.getByRole('button', { name: 'Dining' }).props.accessibilityState.selected).toBe(false);
  });

  it('goes back from Save changes and the back arrow', async () => {
    await render(<EditEntryScreen />);
    await fireEvent.press(screen.getByRole('button', { name: 'Save changes' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Go back' }));
    expect(mockBack).toHaveBeenCalledTimes(2);
  });

  it('sends an unknown entry home', async () => {
    mockEntryId = 'nope';
    await render(<EditEntryScreen />);
    expect(screen.getByText('redirect:/home')).toBeTruthy();
  });

  it('shows the save failed message', async () => {
    mockState = 'save-failed';
    await render(<EditEntryScreen />);
    expect(screen.getByText("Couldn't save your mission. Your changes are still here. Try again.")).toBeTruthy();
    mockState = undefined;
  });
});
