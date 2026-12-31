import { fireEvent, render, screen } from '@testing-library/react-native';

import AccountScreen from './index';

const mockBack = jest.fn();
const mockReplace = jest.fn();
const mockPush = jest.fn();

jest.mock('expo-router', () => ({
  useRouter: () => ({ back: mockBack, replace: mockReplace, push: mockPush }),
}));
jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: ({ children }: { children: React.ReactNode }) => children,
}));

describe('AccountScreen', () => {
  beforeEach(() => {
    mockBack.mockClear();
    mockReplace.mockClear();
    mockPush.mockClear();
  });

  it('shows the Figma copy and the signed-in email', async () => {
    await render(<AccountScreen />);
    expect(screen.getByText('ACCOUNT')).toBeTruthy();
    expect(screen.getByText('YOUR ACCOUNT')).toBeTruthy();
    expect(screen.getByText('Account')).toBeTruthy();
    expect(screen.getByText('Sign out, or close your account for good.')).toBeTruthy();
    expect(screen.getByText('SIGNED IN AS')).toBeTruthy();
    expect(screen.getByText('you@example.com')).toBeTruthy();
  });

  it('goes back from the back button', async () => {
    await render(<AccountScreen />);
    await fireEvent.press(screen.getByRole('button', { name: 'Go back' }));
    expect(mockBack).toHaveBeenCalledTimes(1);
  });

  it('goes to Sign in from Sign out', async () => {
    await render(<AccountScreen />);
    await fireEvent.press(screen.getByRole('button', { name: 'Sign out' }));
    expect(mockReplace).toHaveBeenCalledWith('/sign-in');
  });

  it('opens the confirmation from Delete account', async () => {
    await render(<AccountScreen />);
    await fireEvent.press(screen.getByRole('button', { name: 'Delete account' }));
    expect(mockPush).toHaveBeenCalledWith('/delete-account');
  });
});
