import { render, screen } from '@testing-library/react-native';

import GradientText from './index';

describe('GradientText', () => {
  it('can be found by its text for screen readers', async () => {
    await render(<GradientText gradient="voltage">balloon ride</GradientText>);
    expect(screen.getByLabelText('balloon ride')).toBeTruthy();
  });
});
