const appServerFunctionBase = '/scar-javier-l-pez/_serverFn/';

// Some runners serve RPCs at the root despite generating subpath client URLs.
// Normalize only RPCs, retaining the method, body, origin and security headers.
export function normalizeServerFunctionRequest(request: Request): Request {
  const base = '/_serverFn/';
  const url = new URL(request.url);
  if (!url.pathname.startsWith(appServerFunctionBase)) return request;
  url.pathname = `${base.replace(/\/$/, '')}/${url.pathname.slice(appServerFunctionBase.length)}`;
  const init: RequestInit & { duplex: 'half' } = {
    method: request.method,
    headers: request.headers,
    body: request.body,
    redirect: request.redirect,
    signal: request.signal,
    duplex: 'half',
  };
  return new Request(url, init);
}