import { fireEvent, render, screen } from '@testing-library/react-native';

import DeleteItemScreen from './index';

const mockBack = jest.fn();
const mockReplace = jest.fn();
let mockId = 'kyoto';
let mockState: string | undefined;

jest.mock('expo-router', () => ({
  useRouter: () => ({ back: mockBack, replace: mockReplace, push: jest.fn() }),
  useLocalSearchParams: () => ({ id: mockId, state: mockState }),
  Redirect: ({ href }: { href: string }) => {
    const { Text } = require('react-native');
    return <Text>{`redirect:${href}`}</Text>;
  },
}));
jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: ({ children }: { children: React.ReactNode }) => children,
}));

describe('DeleteItemScreen', () => {
  beforeEach(() => {
    mockBack.mockClear();
    mockReplace.mockClear();
    mockId = 'kyoto';
    mockState = undefined;
  });

  it('shows the confirmation copy over the item', async () => {
    await render(<DeleteItemScreen />);
    expect(screen.getByText('ABORT MISSION?')).toBeTruthy();
    expect(screen.getByText('Are We Pulling the Plug?')).toBeTruthy();
    expect(screen.getByText('You’re about to erase this mission and everything attached to it.')).toBeTruthy();
    // The item underneath is hidden from screen readers, so look for it with hidden elements included.
    expect(screen.getByText('ITEM 01 / 04', { includeHiddenElements: true })).toBeTruthy();
  });

  it('goes Home from Abort Mission', async () => {
    await render(<DeleteItemScreen />);
    await fireEvent.press(screen.getByRole('button', { name: 'Abort Mission' }));
    expect(mockReplace).toHaveBeenCalledWith('/home');
  });

  it('goes back to the item from Keep item', async () => {
    await render(<DeleteItemScreen />);
    await fireEvent.press(screen.getByRole('button', { name: 'Keep item' }));
    expect(mockBack).toHaveBeenCalledTimes(1);
  });

  it('sends an unknown item home', async () => {
    mockId = 'nope';
    await render(<DeleteItemScreen />);
    expect(screen.getByText('redirect:/home')).toBeTruthy();
  });

  it('keeps the dialog open and shows the delete failed message', async () => {
    mockState = 'delete-failed';
    await render(<DeleteItemScreen />);
    expect(screen.getByText("Couldn't delete this mission. Try again.")).toBeTruthy();
    expect(screen.getByText('ABORT MISSION?')).toBeTruthy();
  });

  it('shows no failure message normally', async () => {
    await render(<DeleteItemScreen />);
    expect(screen.queryByText("Couldn't delete this mission. Try again.")).toBeNull();
  });
});
