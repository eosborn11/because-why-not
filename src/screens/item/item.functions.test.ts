import { filterEntries, heroColorFor, itemPositionLabel, splitTitle, stopCountLabel } from './item.functions';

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

describe('stopCountLabel', () => {
  it('uses the singular for one stop', () => {
    expect(stopCountLabel(1)).toBe('1 STOP');
    expect(stopCountLabel(3)).toBe('3 STOPS');
    expect(stopCountLabel(0)).toBe('0 STOPS');
  });
});

describe('filterEntries', () => {
  const entries = [
    { id: 'a', category: 'Places' as const },
    { id: 'b', category: 'Dining' as const },
    { id: 'c', category: 'Attractions' as const },
  ];

  it('shows everything for All, numbered from 1', () => {
    expect(filterEntries(entries, 'All').map(({ order }) => order)).toEqual([1, 2, 3]);
  });

  it('keeps each entry’s place in the full itinerary when filtered', () => {
    expect(filterEntries(entries, 'Dining')).toEqual([{ entry: entries[1], order: 2 }]);
  });

  it('returns nothing when no entry matches', () => {
    expect(filterEntries(entries, 'Events')).toEqual([]);
  });
});
