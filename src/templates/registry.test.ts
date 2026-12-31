import { describe, expect, it } from 'vitest';
import { packageLabel, templates } from './registry';

describe('package labels', () => {
  it('gives every template its agreed package', () => {
    expect(Object.fromEntries(templates.map((t) => [t.slug, t.package.name]))).toEqual({
      'corner-house': 'Ihsan',
      ember: 'Hasan',
      'sunny-side': 'Hasan',
      'anjung-telang': 'Ahsan',
      'tiga-tangkai': 'Ahsan',
    });
  });

  it('reads naturally in English and Malay', () => {
    expect(packageLabel('Hasan')).toBe('Hasan package');
    expect(packageLabel('Ahsan', 'ms')).toBe('Pakej Ahsan');
  });
});
