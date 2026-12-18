import { gradients } from '@/constants';

import { glowFor } from './glowFor';

describe('glowFor', () => {
  it('uses the first color of the gradient as the shadow color', () => {
    expect(glowFor('voltage').shadowColor).toBe(gradients.voltage[0]);
  });

  it('has no vertical offset for the soft glow and an offset for the others', () => {
    expect(glowFor('voltage', 'soft').shadowOffset?.height).toBe(0);
    expect(glowFor('voltage', 'button').shadowOffset?.height).toBe(4);
  });
});
