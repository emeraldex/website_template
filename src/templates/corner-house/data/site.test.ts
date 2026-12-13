import { describe, expect, it } from 'vitest';
import { halalLabel, site } from '@/templates/corner-house/data/site';

describe('halal label', () => {
  it('only calls the cafe "Halal" when a certificate is filled in', () => {
    expect(site.halalCertificate).toBe('');
    expect(halalLabel()).toBe('Muslim-friendly');
    expect(halalLabel('JAKIM halal certificate no. 123')).toBe('Halal');
    expect(halalLabel('   ')).toBe('Muslim-friendly');
  });
});
