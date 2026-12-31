import { fireEvent, render, screen } from '@testing-library/react-native';

import ForgotPasswordScreen from './index';

const mockReplace = jest.fn();

jest.mock('expo-router', () => ({
  useRouter: () => ({ replace: mockReplace }),
}));
jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: ({ children }: { children: React.ReactNode }) => children,
}));

describe('ForgotPasswordScreen', () => {
  beforeEach(() => mockReplace.mockClear());

  it('shows the Figma copy', async () => {
    await render(<ForgotPasswordScreen />);
    expect(screen.getByText('03 / LOST AND FOUND')).toBeTruthy();
    expect(screen.getByText('Forgot password?')).toBeTruthy();
    expect(screen.getByText('Enter your email and we will send you a reset link.')).toBeTruthy();
    expect(screen.getByText('EMAIL')).toBeTruthy();
    expect(screen.getByPlaceholderText('you@example.com')).toBeTruthy();
    expect(screen.getByText('Remembered it?')).toBeTruthy();
  });

  it('keeps what is typed in the email field', async () => {
    await render(<ForgotPasswordScreen />);
    await fireEvent.changeText(screen.getByPlaceholderText('you@example.com'), 'a@b.co');
    expect(screen.getByPlaceholderText('you@example.com').props.value).toBe('a@b.co');
  });

  it('goes to Check your inbox from Send reset link', async () => {
    await render(<ForgotPasswordScreen />);
    await fireEvent.press(screen.getByRole('button', { name: 'Send reset link' }));
    expect(mockReplace).toHaveBeenCalledWith('/forgot-password-sent');
  });

  it('goes to Sign in from the Sign in link', async () => {
    await render(<ForgotPasswordScreen />);
    await fireEvent.press(screen.getByRole('button', { name: 'Sign in' }));
    expect(mockReplace).toHaveBeenCalledWith('/sign-in');
  });
});
