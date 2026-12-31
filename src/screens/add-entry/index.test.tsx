import { fireEvent, render, screen } from '@testing-library/react-native';

import AddEntryScreen from './index';

const mockBack = jest.fn();
let mockItemId = 'kyoto';
let mockState: string | undefined;

jest.mock('expo-router', () => ({
  useRouter: () => ({ back: mockBack }),
  useLocalSearchParams: () => ({ itemId: mockItemId, state: mockState }),
  Redirect: ({ href }: { href: string }) => {
    const { Text } = require('react-native');
    return <Text>{`redirect:${href}`}</Text>;
  },
}));
jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: ({ children }: { children: React.ReactNode }) => children,
}));

describe('AddEntryScreen', () => {
  beforeEach(() => {
    mockBack.mockClear();
    mockItemId = 'kyoto';
  });

  it('shows the form copy and the parent item title', async () => {
    await render(<AddEntryScreen />);
    expect(screen.getByText('Add itinerary entry')).toBeTruthy();
    expect(screen.getByText('Make a plan, one stop at a time.')).toBeTruthy();
    expect(screen.getByText('ITINERARY FOR')).toBeTruthy();
    expect(screen.getByText('See Kyoto in spring')).toBeTruthy();
    expect(screen.getByPlaceholderText('Name this stop')).toBeTruthy();
    expect(screen.getByPlaceholderText('Address or https://…')).toBeTruthy();
    expect(screen.getByPlaceholderText('Timing, tickets, or a little reminder…')).toBeTruthy();
  });

  it('starts with no category selected and selects one when tapped', async () => {
    await render(<AddEntryScreen />);
    expect(screen.getByRole('button', { name: 'Dining' }).props.accessibilityState.selected).toBe(false);
    await fireEvent.press(screen.getByRole('button', { name: 'Dining' }));
    expect(screen.getByRole('button', { name: 'Dining' }).props.accessibilityState.selected).toBe(true);
    expect(screen.getByRole('button', { name: 'Places' }).props.accessibilityState.selected).toBe(false);
  });

  it('goes back from the Add button and the back arrow', async () => {
    await render(<AddEntryScreen />);
    await fireEvent.press(screen.getByRole('button', { name: 'Add to itinerary' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Go back' }));
    expect(mockBack).toHaveBeenCalledTimes(2);
  });

  it('sends an unknown item home', async () => {
    mockItemId = 'nope';
    await render(<AddEntryScreen />);
    expect(screen.getByText('redirect:/home')).toBeTruthy();
  });

  it('shows the save failed message', async () => {
    mockState = 'save-failed';
    await render(<AddEntryScreen />);
    expect(screen.getByText("Couldn't save your mission. Your changes are still here. Try again.")).toBeTruthy();
    mockState = undefined;
  });
});
