import { fireEvent, render, screen } from '@testing-library/react-native';

import SignUpScreen from './index';

const mockReplace = jest.fn();
let mockParams: { state?: string } = {};

jest.mock('expo-router', () => ({
  useRouter: () => ({ replace: mockReplace }),
  useLocalSearchParams: () => mockParams,
}));
jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: ({ children }: { children: React.ReactNode }) => children,
}));

describe('SignUpScreen', () => {
  beforeEach(() => {
    mockReplace.mockClear();
    mockParams = {};
  });

  it('shows the Figma copy', async () => {
    await render(<SignUpScreen />);
    expect(screen.getByText('01 / NEW PASSPORT')).toBeTruthy();
    expect(screen.getByText('Create your account')).toBeTruthy();
    expect(screen.getByText('Big plans, little detours. Keep them all here.')).toBeTruthy();
    expect(screen.getByText('NAME')).toBeTruthy();
    expect(screen.getByText('EMAIL')).toBeTruthy();
    expect(screen.getByText('PASSWORD')).toBeTruthy();
    expect(screen.getByPlaceholderText('Your name')).toBeTruthy();
    expect(screen.getByPlaceholderText('you@example.com')).toBeTruthy();
    expect(screen.getByPlaceholderText('At least 8 characters')).toBeTruthy();
    expect(screen.getByText('Already have an account?')).toBeTruthy();
    expect(screen.queryByText('Forgot password?')).toBeNull();
  });

  it('keeps what is typed in the fields', async () => {
    await render(<SignUpScreen />);
    await fireEvent.changeText(screen.getByPlaceholderText('Your name'), 'Erica');
    expect(screen.getByPlaceholderText('Your name').props.value).toBe('Erica');
  });

  it('hides the password until the eye is tapped', async () => {
    await render(<SignUpScreen />);
    expect(screen.getByPlaceholderText('At least 8 characters').props.secureTextEntry).toBe(true);
    await fireEvent.press(screen.getByRole('button', { name: 'Show password' }));
    expect(screen.getByPlaceholderText('At least 8 characters').props.secureTextEntry).toBe(false);
  });

  it('goes to Home on Create account', async () => {
    await render(<SignUpScreen />);
    await fireEvent.press(screen.getByRole('button', { name: 'Create account' }));
    expect(mockReplace).toHaveBeenCalledWith('/home');
  });

  it('goes to Sign in on the Sign in link', async () => {
    await render(<SignUpScreen />);
    await fireEvent.press(screen.getByRole('button', { name: 'Sign in' }));
    expect(mockReplace).toHaveBeenCalledWith('/sign-in');
  });

  it('shows a red mark and a message on the fields that need fixing', async () => {
    mockParams = { state: 'field-errors' };
    await render(<SignUpScreen />);
    expect(screen.getByText('NAME *')).toBeTruthy();
    expect(screen.getByText('Tell us what to call you.')).toBeTruthy();
    expect(screen.getByText('PASSWORD *')).toBeTruthy();
    expect(screen.getByText('Use at least 8 characters.')).toBeTruthy();
    expect(screen.getByText('EMAIL')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Show password' })).toBeNull();
  });

  it('shows the generic message when the email is already used', async () => {
    mockParams = { state: 'email-in-use' };
    await render(<SignUpScreen />);
    expect(screen.getByText("We couldn't create that account. Try again.")).toBeTruthy();
  });

  it('dims the button and changes its label while loading', async () => {
    mockParams = { state: 'loading' };
    await render(<SignUpScreen />);
    expect(screen.getByRole('button', { name: 'Creating account…' })).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Create account' })).toBeNull();
  });

  it('shows Check your inbox and goes back to Sign in', async () => {
    mockParams = { state: 'inbox' };
    await render(<SignUpScreen />);
    expect(screen.getByText('03 / ALMOST THERE')).toBeTruthy();
    expect(screen.getByText('Check your inbox')).toBeTruthy();
    expect(screen.getByText('Nothing yet?')).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: 'Back to sign in' }));
    expect(mockReplace).toHaveBeenCalledWith('/sign-in');
  });

  it('ignores a state it does not know', async () => {
    mockParams = { state: 'nope' };
    await render(<SignUpScreen />);
    expect(screen.getByText('Create your account')).toBeTruthy();
  });
});
