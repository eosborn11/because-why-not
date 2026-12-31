import { render, screen } from '@testing-library/react-native';

import FormMessage from './index';

describe('FormMessage', () => {
  it('shows the message as an alert', async () => {
    await render(<FormMessage message="Something went wrong." />);
    expect(screen.getByRole('alert')).toBeTruthy();
    expect(screen.getByText('Something went wrong.')).toBeTruthy();
  });

  it('renders the warning tone too', async () => {
    await render(<FormMessage tone="warning" message="You're offline." />);
    expect(screen.getByText("You're offline.")).toBeTruthy();
  });
});
