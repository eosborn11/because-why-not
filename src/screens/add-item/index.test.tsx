import { fireEvent, render, screen } from '@testing-library/react-native';

import AddItemScreen from './index';

const mockBack = jest.fn();
let mockParams: { state?: string } = {};

jest.mock('expo-router', () => ({
  useRouter: () => ({ back: mockBack }),
  useLocalSearchParams: () => mockParams,
}));
jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: ({ children }: { children: React.ReactNode }) => children,
}));

describe('AddItemScreen', () => {
  beforeEach(() => {
    mockBack.mockClear();
    mockParams = {};
  });

  it('shows the save failed message and keeps what was typed', async () => {
    mockParams = { state: 'save-failed' };
    await render(<AddItemScreen />);
    expect(screen.getByText("Couldn't save your mission. Your changes are still here. Try again.")).toBeTruthy();
    expect(screen.getByPlaceholderText('Mission Name?').props.value).toBe('See Kyoto in spring');
  });

  it('shows no failure message normally', async () => {
    await render(<AddItemScreen />);
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('shows the form copy', async () => {
    await render(<AddItemScreen />);
    expect(screen.getByText('Add an item')).toBeTruthy();
    expect(screen.getByText('If it makes you say “why not?”, it belongs here.')).toBeTruthy();
    expect(screen.getByPlaceholderText('Mission Name?')).toBeTruthy();
    expect(screen.getByPlaceholderText('What’s the story behind this one?')).toBeTruthy();
    expect(screen.queryByText('Every mission needs a name.')).toBeNull();
  });

  it('starts with no type selected and selects one when tapped', async () => {
    await render(<AddItemScreen />);
    expect(screen.getByRole('button', { name: 'Events' }).props.accessibilityState.selected).toBe(false);
    await fireEvent.press(screen.getByRole('button', { name: 'Events' }));
    expect(screen.getByRole('button', { name: 'Events' }).props.accessibilityState.selected).toBe(true);
    expect(screen.getByRole('button', { name: 'Places' }).props.accessibilityState.selected).toBe(false);
  });

  it('shows the validation message for an empty or blank name and stays on the screen', async () => {
    await render(<AddItemScreen />);
    await fireEvent.press(screen.getByRole('button', { name: 'Add to my list' }));
    expect(screen.getByText('Every mission needs a name.')).toBeTruthy();
    await fireEvent.changeText(screen.getByPlaceholderText('Mission Name?'), '   ');
    await fireEvent.press(screen.getByRole('button', { name: 'Add to my list' }));
    expect(screen.getByText('Every mission needs a name.')).toBeTruthy();
    expect(mockBack).not.toHaveBeenCalled();
  });

  it('clears the message when a name is typed, then goes back to Home on Add', async () => {
    await render(<AddItemScreen />);
    await fireEvent.press(screen.getByRole('button', { name: 'Add to my list' }));
    await fireEvent.changeText(screen.getByPlaceholderText('Mission Name?'), 'Swim with turtles');
    expect(screen.queryByText('Every mission needs a name.')).toBeNull();
    await fireEvent.press(screen.getByRole('button', { name: 'Add to my list' }));
    expect(mockBack).toHaveBeenCalledTimes(1);
  });

  it('goes back from the back arrow', async () => {
    await render(<AddItemScreen />);
    await fireEvent.press(screen.getByRole('button', { name: 'Go back' }));
    expect(mockBack).toHaveBeenCalledTimes(1);
  });
});
