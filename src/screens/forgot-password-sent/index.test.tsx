import { fireEvent, render, screen } from '@testing-library/react-native';

import ForgotPasswordSentScreen from './index';

const mockReplace = jest.fn();

jest.mock('expo-router', () => ({
  useRouter: () => ({ replace: mockReplace }),
}));
jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: ({ children }: { children: React.ReactNode }) => children,
}));

describe('ForgotPasswordSentScreen', () => {
  beforeEach(() => mockReplace.mockClear());

  it('shows the Figma copy without saying whether the email has an account', async () => {
    await render(<ForgotPasswordSentScreen />);
    expect(screen.getByText('04 / HELP IS ON THE WAY')).toBeTruthy();
    expect(screen.getByText('Check your inbox')).toBeTruthy();
    expect(screen.getByText('If that email has an account, a reset link is on its way.')).toBeTruthy();
    expect(screen.getByText('Nothing yet?')).toBeTruthy();
  });

  it('goes to Sign in from Back to sign in', async () => {
    await render(<ForgotPasswordSentScreen />);
    await fireEvent.press(screen.getByRole('button', { name: 'Back to sign in' }));
    expect(mockReplace).toHaveBeenCalledWith('/sign-in');
  });

  it('stays put on Send again', async () => {
    await render(<ForgotPasswordSentScreen />);
    await fireEvent.press(screen.getByRole('button', { name: 'Send again' }));
    expect(mockReplace).not.toHaveBeenCalled();
  });
});
