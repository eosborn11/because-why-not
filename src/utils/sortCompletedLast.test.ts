import { sortCompletedLast } from './sortCompletedLast';

describe('sortCompletedLast', () => {
  const items = [
    { id: 'a', completed: true },
    { id: 'b', completed: false },
    { id: 'c', completed: true },
    { id: 'd', completed: false },
  ];

  it('puts planned items first and completed items last, keeping order inside each group', () => {
    expect(sortCompletedLast(items).map((item) => item.id)).toEqual(['b', 'd', 'a', 'c']);
  });

  it('does not change the original list', () => {
    sortCompletedLast(items);
    expect(items.map((item) => item.id)).toEqual(['a', 'b', 'c', 'd']);
  });
});
