import { fireEvent, render, screen } from '@testing-library/react-native';

import SignInScreen from './index';

const mockReplace = jest.fn();
const mockPush = jest.fn();
let mockParams: { state?: string } = {};

jest.mock('expo-router', () => ({
  useRouter: () => ({ replace: mockReplace, push: mockPush }),
  useLocalSearchParams: () => mockParams,
}));
jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: ({ children }: { children: React.ReactNode }) => children,
}));

describe('SignInScreen', () => {
  beforeEach(() => {
    mockReplace.mockClear();
    mockPush.mockClear();
    mockParams = {};
  });

  it('shows the normal screen and goes to Home on Sign in', async () => {
    await render(<SignInScreen />);
    expect(screen.getByText('Pick up where your curiosity left off.')).toBeTruthy();
    expect(screen.getByText('EMAIL')).toBeTruthy();
    expect(screen.queryByRole('alert')).toBeNull();
    await fireEvent.press(screen.getByRole('button', { name: 'Sign in' }));
    expect(mockReplace).toHaveBeenCalledWith('/home');
  });

  it('opens Forgot password from the link', async () => {
    await render(<SignInScreen />);
    await fireEvent.press(screen.getByRole('button', { name: 'Forgot password?' }));
    expect(mockPush).toHaveBeenCalledWith('/forgot-password');
  });

  it('shows the wrong details message', async () => {
    mockParams = { state: 'wrong-details' };
    await render(<SignInScreen />);
    expect(screen.getByText("That email and password don't match. Try again.")).toBeTruthy();
  });

  it('shows the network failure message', async () => {
    mockParams = { state: 'network-failure' };
    await render(<SignInScreen />);
    expect(screen.getByText("Can't reach the server. Check your connection and try again.")).toBeTruthy();
  });

  it('marks the fields that need fixing and drops the eye button', async () => {
    mockParams = { state: 'field-errors' };
    await render(<SignInScreen />);
    expect(screen.getByText('EMAIL *')).toBeTruthy();
    expect(screen.getByText('Enter a valid email address.')).toBeTruthy();
    expect(screen.getByPlaceholderText('you@example')).toBeTruthy();
    expect(screen.getByText('PASSWORD *')).toBeTruthy();
    expect(screen.getByText('Password is required.')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Show password' })).toBeNull();
  });

  it('changes the button label while loading', async () => {
    mockParams = { state: 'loading' };
    await render(<SignInScreen />);
    expect(screen.getByRole('button', { name: 'Signing in…' })).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Sign in' })).toBeNull();
  });
});
