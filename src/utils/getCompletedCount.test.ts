import { getCompletedCount } from './getCompletedCount';

describe('getCompletedCount', () => {
  it('counts completed items out of all items', () => {
    expect(getCompletedCount([{ completed: true }, { completed: false }, { completed: false }])).toEqual({ done: 1, total: 3 });
  });

  it('handles an empty list', () => {
    expect(getCompletedCount([])).toEqual({ done: 0, total: 0 });
  });
});
