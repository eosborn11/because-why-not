import { entryMetadata } from './itineraryEntryCard.functions';

describe('entryMetadata', () => {
  it('pads the number and uses the Figma spacing around the slash', () => {
    expect(entryMetadata(1, 'Places')).toBe('01  /  PLACES');
    expect(entryMetadata(12, 'Dining')).toBe('12  /  DINING');
  });
});
