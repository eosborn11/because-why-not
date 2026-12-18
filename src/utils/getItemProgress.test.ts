import { getItemProgress } from './getItemProgress';

describe('getItemProgress', () => {
  it('counts done entries out of all entries', () => {
    expect(getItemProgress([{ done: true }, { done: false }, { done: false }])).toEqual({ done: 1, total: 3 });
  });

  it('has no progress when the item has no itinerary', () => {
    expect(getItemProgress([])).toBeUndefined();
  });
});
