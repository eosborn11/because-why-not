import { withAlpha } from './withAlpha';

describe('withAlpha', () => {
  it('turns a hex color into rgba', () => {
    expect(withAlpha('#FF8DDB', 0.38)).toBe('rgba(255, 141, 219, 0.38)');
  });
});
