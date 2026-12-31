import { fireEvent, render, screen } from '@testing-library/react-native';

import EditItemScreen from './index';

const mockBack = jest.fn();
const mockPush = jest.fn();
let mockId = 'kyoto';
let mockState: string | undefined;

jest.mock('expo-router', () => ({
  useRouter: () => ({ back: mockBack, push: mockPush }),
  useLocalSearchParams: () => ({ id: mockId, state: mockState }),
  Redirect: ({ href }: { href: string }) => {
    const { Text } = require('react-native');
    return <Text>{`redirect:${href}`}</Text>;
  },
}));
jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: ({ children }: { children: React.ReactNode }) => children,
}));

describe('EditItemScreen', () => {
  beforeEach(() => {
    mockBack.mockClear();
    mockPush.mockClear();
    mockId = 'kyoto';
    mockState = undefined;
  });

  it('shows the form copy', async () => {
    await render(<EditItemScreen />);
    expect(screen.getByText('Edit item')).toBeTruthy();
    expect(screen.getByText('Plans change. That’s part of the fun.')).toBeTruthy();
    expect(screen.getByText('MISSION NAME *')).toBeTruthy();
  });

  it('starts with the item values filled in', async () => {
    await render(<EditItemScreen />);
    expect(screen.getByDisplayValue('See Kyoto in spring')).toBeTruthy();
    expect(screen.getByDisplayValue('Catch the blossoms before the crowds.')).toBeTruthy();
  });

  it('starts with the item type selected and the toggle off, and lets the type change', async () => {
    await render(<EditItemScreen />);
    expect(screen.getByRole('button', { name: 'Places' }).props.accessibilityState.selected).toBe(true);
    expect(screen.getByRole('switch', { name: 'Mission Accomplished' }).props.accessibilityState.checked).toBe(false);
    await fireEvent.press(screen.getByRole('button', { name: 'Events' }));
    expect(screen.getByRole('button', { name: 'Events' }).props.accessibilityState.selected).toBe(true);
    expect(screen.getByRole('button', { name: 'Places' }).props.accessibilityState.selected).toBe(false);
  });

  it('goes back from Save changes and the back arrow', async () => {
    await render(<EditItemScreen />);
    await fireEvent.press(screen.getByRole('button', { name: 'Save changes' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Go back' }));
    expect(mockBack).toHaveBeenCalledTimes(2);
  });

  it('opens the Delete item confirmation from Abort Mission', async () => {
    await render(<EditItemScreen />);
    await fireEvent.press(screen.getByRole('button', { name: 'Abort Mission' }));
    expect(mockPush).toHaveBeenCalledWith('/delete-item/kyoto');
  });

  it('sends an unknown item home', async () => {
    mockId = 'nope';
    await render(<EditItemScreen />);
    expect(screen.getByText('redirect:/home')).toBeTruthy();
  });

  it('shows the save failed message', async () => {
    mockState = 'save-failed';
    await render(<EditItemScreen />);
    expect(screen.getByText("Couldn't save your mission. Your changes are still here. Try again.")).toBeTruthy();
  });
});
