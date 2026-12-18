import { heroColorFor, itemPositionLabel, splitTitle } from './item.functions';

describe('splitTitle', () => {
  it.each([
    ['See Kyoto in spring', ['See Kyoto', 'in spring']],
    ['Explore Gardens by the Bay', ['Explore Gardens', 'by the Bay']],
    ['Dance at a desert festival', ['Dance at a', 'desert festival']],
    ['Take a hot-air balloon ride', ['Take a hot-air', 'balloon ride']],
  ])('breaks "%s" the way Figma does', (title, lines) => {
    expect(splitTitle(title)).toEqual(lines);
  });

  it('leaves a one-word title on one line', () => {
    expect(splitTitle('Kyoto')).toEqual(['Kyoto', '']);
  });
});

describe('itemPositionLabel', () => {
  it('counts from 1 and pads to two digits', () => {
    expect(itemPositionLabel(0, 4)).toBe('ITEM 01 / 04');
    expect(itemPositionLabel(3, 4)).toBe('ITEM 04 / 04');
  });
});

describe('heroColorFor', () => {
  it('uses the category color from the Figma frames', () => {
    expect(heroColorFor('Places')).toBe('cyan');
    expect(heroColorFor('Attractions')).toBe('green');
    expect(heroColorFor('Events')).toBe('orange');
  });
});
