// functions/_middleware.js
const LAUNCH_MS = Date.parse('2026-12-27T07:00:00+01:00');

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const path = url.pathname;

  if (Date.now() >= LAUNCH_MS) {
    return context.next();
  }

  if (path === '/launch' || path === '/launch/') {
    return context.next();
  }

  const accept = context.request.headers.get('Accept') || '';
  const isNavigation =
    context.request.method === 'GET' && accept.includes('text/html');

  if (!isNavigation) {
    return context.next();
  }

  const countdownUrl = new URL('/launch', url);
  return context.env.ASSETS.fetch(new Request(countdownUrl, context.request));
}
