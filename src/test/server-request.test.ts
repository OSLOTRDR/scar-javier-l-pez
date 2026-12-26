import { describe, expect, it } from 'vitest';
import { normalizeServerFunctionRequest } from '@/lib/server-request';

describe('Contact RPC under the deployment subpath', () => {
  it('preserves the contact body and security headers when the runner uses root RPCs', async () => {
    const request = new Request('https://example.com/scar-javier-l-pez/_serverFn/contact?x=1', {
      method: 'POST', body: 'contact data', headers: { origin: 'https://example.com', 'x-tsr-serverfn': 'true' },
    });
    const result = normalizeServerFunctionRequest(request);
    expect(result.url).toBe('https://example.com/_serverFn/contact?x=1');
    expect(result.method).toBe('POST');
    expect(await result.text()).toBe('contact data');
    expect(result.headers.get('origin')).toBe('https://example.com');
    expect(result.headers.get('x-tsr-serverfn')).toBe('true');
  });
  it('leaves the canonical RPC address untouched', () => {
    const request = new Request('https://example.com/_serverFn/contact');
    expect(normalizeServerFunctionRequest(request)).toBe(request);
  });
  it('never rewrites normal pages or similar paths', () => {
    for (const path of ['/scar-javier-l-pez/', '/scar-javier-l-pez/_serverFn-other/contact', '/_serverFn/contact']) {
      const request = new Request(`https://example.com${path}`);
      expect(normalizeServerFunctionRequest(request)).toBe(request);
    }
  });
});