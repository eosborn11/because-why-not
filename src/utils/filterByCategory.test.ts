import { filterByCategory } from './filterByCategory';

describe('filterByCategory', () => {
  const items = [
    { id: 'a', category: 'Places' as const },
    { id: 'b', category: 'Events' as const },
    { id: 'c', category: 'Places' as const },
  ];

  it('keeps everything for All, in the same order', () => {
    expect(filterByCategory(items, 'All').map((item) => item.id)).toEqual(['a', 'b', 'c']);
  });

  it('keeps only the chosen category', () => {
    expect(filterByCategory(items, 'Places').map((item) => item.id)).toEqual(['a', 'c']);
  });

  it('returns an empty list when nothing matches', () => {
    expect(filterByCategory(items, 'Experiences')).toEqual([]);
  });

  it('does not change the original list', () => {
    filterByCategory(items, 'Events');
    expect(items).toHaveLength(3);
  });
});
