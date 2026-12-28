import { gradients } from '@/constants';

import { glowFor } from './glowFor';

describe('glowFor', () => {
  it('uses the first color of the gradient as the shadow color', () => {
    expect(glowFor('voltage').shadowColor).toBe(gradients.voltage[0]);
  });

  it('uses a given color instead (the selected Events chip glows orange)', () => {
    expect(glowFor('heatwaveFlip', 'soft', '#FF8A1F').shadowColor).toBe('#FF8A1F');
  });

  it('has no vertical offset for the soft glow and an offset for the others', () => {
    expect(glowFor('voltage', 'soft').shadowOffset?.height).toBe(0);
    expect(glowFor('voltage', 'button').shadowOffset?.height).toBe(4);
  });
});
