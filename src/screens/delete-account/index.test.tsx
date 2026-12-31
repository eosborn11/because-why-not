import { fireEvent, render, screen } from '@testing-library/react-native';

import DeleteAccountScreen from './index';

const mockBack = jest.fn();
const mockReplace = jest.fn();

jest.mock('expo-router', () => ({
  useRouter: () => ({ back: mockBack, replace: mockReplace, push: jest.fn() }),
}));
jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: ({ children }: { children: React.ReactNode }) => children,
}));

describe('DeleteAccountScreen', () => {
  beforeEach(() => {
    mockBack.mockClear();
    mockReplace.mockClear();
  });

  it('shows the confirmation copy over the Account screen', async () => {
    await render(<DeleteAccountScreen />);
    expect(screen.getByText('DELETE ACCOUNT?')).toBeTruthy();
    expect(screen.getByText('Close This Account?')).toBeTruthy();
    expect(screen.getByText('This erases your account, every mission and every itinerary. It cannot be undone.')).toBeTruthy();
    // The Account screen underneath is hidden from screen readers, so look with hidden elements included.
    expect(screen.getByText('YOUR ACCOUNT', { includeHiddenElements: true })).toBeTruthy();
  });

  it('goes to Sign in from Delete account', async () => {
    await render(<DeleteAccountScreen />);
    await fireEvent.press(screen.getByRole('button', { name: 'Delete account' }));
    expect(mockReplace).toHaveBeenCalledWith('/sign-in');
  });

  it('goes back to Account from Keep account', async () => {
    await render(<DeleteAccountScreen />);
    await fireEvent.press(screen.getByRole('button', { name: 'Keep account' }));
    expect(mockBack).toHaveBeenCalledTimes(1);
  });
});
