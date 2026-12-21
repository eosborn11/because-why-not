import { render, screen } from '@testing-library/react-native';

import TerminalLoader from './index';
import { terminalLines } from './terminalLoader.functions';

describe('TerminalLoader', () => {
  it('shows every terminal line and the cursor', async () => {
    await render(<TerminalLoader />);
    for (const line of terminalLines) {
      expect(screen.getByText(line.text)).toBeTruthy();
    }
    expect(screen.getByText('█')).toBeTruthy();
  });

  it('is announced as a progress bar', async () => {
    await render(<TerminalLoader />);
    expect(screen.getByRole('progressbar')).toBeTruthy();
  });
});
