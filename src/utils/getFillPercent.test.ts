import { getFillPercent } from './getFillPercent';

describe('getFillPercent', () => {
  it('gives the percent done', () => {
    expect(getFillPercent(1, 4)).toBe(25);
  });

  it('is 0 when there is nothing to do', () => {
    expect(getFillPercent(0, 0)).toBe(0);
  });

  it('stays between 0 and 100', () => {
    expect(getFillPercent(5, 2)).toBe(100);
    expect(getFillPercent(-1, 2)).toBe(0);
  });
});
