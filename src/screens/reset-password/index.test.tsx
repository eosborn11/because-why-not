import { fireEvent, render, screen } from '@testing-library/react-native';

import ResetPasswordScreen from './index';

const mockReplace = jest.fn();

jest.mock('expo-router', () => ({
  useRouter: () => ({ replace: mockReplace }),
}));
jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: ({ children }: { children: React.ReactNode }) => children,
}));

describe('ResetPasswordScreen', () => {
  beforeEach(() => mockReplace.mockClear());

  it('shows the Figma copy', async () => {
    await render(<ResetPasswordScreen />);
    expect(screen.getByText('05 / FRESH START')).toBeTruthy();
    expect(screen.getByText('New password')).toBeTruthy();
    expect(screen.getByText('Pick something you will remember. At least 8 characters.')).toBeTruthy();
    expect(screen.getByText('NEW PASSWORD')).toBeTruthy();
    expect(screen.getByText('CONFIRM PASSWORD')).toBeTruthy();
    expect(screen.getByPlaceholderText('At least 8 characters')).toBeTruthy();
    expect(screen.getByPlaceholderText('Repeat your password')).toBeTruthy();
    expect(screen.getByText('Changed your mind?')).toBeTruthy();
  });

  it('hides both passwords until their eye is tapped', async () => {
    await render(<ResetPasswordScreen />);
    expect(screen.getByPlaceholderText('At least 8 characters').props.secureTextEntry).toBe(true);
    expect(screen.getByPlaceholderText('Repeat your password').props.secureTextEntry).toBe(true);
  });

  it('goes to Sign in from Save password', async () => {
    await render(<ResetPasswordScreen />);
    await fireEvent.press(screen.getByRole('button', { name: 'Save password' }));
    expect(mockReplace).toHaveBeenCalledWith('/sign-in');
  });

  it('goes to Sign in from the Sign in link', async () => {
    await render(<ResetPasswordScreen />);
    await fireEvent.press(screen.getByRole('button', { name: 'Sign in' }));
    expect(mockReplace).toHaveBeenCalledWith('/sign-in');
  });
});
