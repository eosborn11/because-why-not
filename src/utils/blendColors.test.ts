import { blendColors } from './blendColors';

describe('blendColors', () => {
  it('returns the base at 0 and the tint at 1', () => {
    expect(blendColors('#000000', '#ffffff', 0)).toBe('#000000');
    expect(blendColors('#000000', '#ffffff', 1)).toBe('#ffffff');
  });

  it('mixes halfway', () => {
    expect(blendColors('#000000', '#ffffff', 0.5)).toBe('#808080');
  });
});
