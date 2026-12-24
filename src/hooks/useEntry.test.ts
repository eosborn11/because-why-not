import { useEntry } from './useEntry';

describe('useEntry', () => {
  it('finds an entry and the item it belongs to', () => {
    const { entry, item } = useEntry('kyoto-2');
    expect(entry?.title).toBe('Nishiki Market');
    expect(item?.id).toBe('kyoto');
  });

  it('returns nothing for an unknown id', () => {
    expect(useEntry('nope')).toEqual({ entry: undefined, item: undefined });
    expect(useEntry(undefined)).toEqual({ entry: undefined, item: undefined });
  });
});
