describe('useItems', () => {
  const load = (status: 'ready' | 'empty' | 'loading') => {
    jest.resetModules();
    jest.doMock('@/constants/sample-data', () => ({
      ...jest.requireActual('@/constants/sample-data'),
      homeStatus: status,
    }));
    return require('./useItems').useItems() as { items: unknown[]; status: string };
  };

  it('returns the sample items when ready', () => {
    const result = load('ready');
    expect(result.status).toBe('ready');
    expect(result.items.length).toBeGreaterThan(0);
  });

  it.each(['empty', 'loading'] as const)('returns no items when %s', (status) => {
    const result = load(status);
    expect(result.status).toBe(status);
    expect(result.items).toEqual([]);
  });
});
