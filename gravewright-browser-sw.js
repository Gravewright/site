// Only identified VTT frames use Python. The public website remains static.
const routes = caches.open('gravewright-browser-routes-v1');
const routeURL = id => new URL('/__gravewright_frame__/' + id, self.location.origin);
async function remember(frame, owner) {
  if (frame) await (await routes).put(routeURL(frame), new Response(owner));
}
async function ownerOf(event, url) {
  if (url.pathname.startsWith('/play/vtt/')) return url.searchParams.get('__browser');
  if (!event.clientId) return null;
  const saved = await (await routes).match(routeURL(event.clientId));
  return saved ? saved.text() : null;
}
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('message', event => {
  if (event.data?.type !== 'bind' || new URL(event.source.url).pathname !== '/play/') return;
  event.waitUntil((async () => {
    const live = new Set((await self.clients.matchAll({includeUncontrolled:true})).map(c => c.id));
    const cache = await routes;
    for (const key of await cache.keys()) {
      if (!live.has(new URL(key.url).pathname.split('/').pop())) await cache.delete(key);
    }
    event.ports[0].postMessage({owner:event.source.id});
  })());
});
async function nativeStatic(url) {
  const response = await fetch(new URL('/play/static/' + url.pathname.slice(8) + url.search, url.origin));
  // Preserve the requested /static/ URL as the module's base URL. Returning
  // the fetched Response forwards /play/static/ instead, so relative imports
  // bypass the host import map and create separate copies of shared modules
  // (including the actor drag/drop state).
  const headers = new Headers(response.headers);
  headers.delete('content-encoding');
  headers.delete('content-length');
  return new Response(response.body, {status:response.status,statusText:response.statusText,headers});
}
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  event.respondWith((async () => {
    // Native module workers also import these public application assets. They
    // do not have a campaign owner, and must retain the same /static/ namespace.
    if (url.origin === self.location.origin && url.pathname.startsWith('/static/')
        && ['GET','HEAD'].includes(event.request.method)) return nativeStatic(url);
    const owner = await ownerOf(event, url);
    if (!owner) {
      // A missing/restarting client must never turn a private virtual request
      // into a request to the public static host.
      if (url.origin===self.location.origin && (
        !['GET','HEAD'].includes(event.request.method)
        || /^\/(?:api|game|inside|accounts|administration|media|modules)(?:\/|$)/.test(url.pathname)
      )) return new Response('Open /play/ to use the local instance.',{status:503});
      const client=event.clientId && await self.clients.get(event.clientId);
      if(url.origin!==self.location.origin && client && /^\/(?:play|static)\//.test(new URL(client.url).pathname)) {
        return new Response('External requests are disabled in the local demo.',{status:403});
      }
      return fetch(event.request);
    }
    if (url.origin !== self.location.origin) return new Response('External requests are disabled in the local demo.', {status:403});
    const parent = await self.clients.get(owner);
    if (!parent || new URL(parent.url).pathname !== '/play/') {
      return new Response('Reopen /play/ to resume this local instance.', {status:503});
    }
    await remember(event.resultingClientId, owner);
    const launch = url.pathname.startsWith('/play/vtt/');
    if (url.pathname.startsWith('/play/') && !launch) return fetch(event.request);
    const bytes = new Uint8Array(await event.request.arrayBuffer());
    let body = '';
    for (let offset = 0; offset < bytes.length; offset += 32768) {
      body += String.fromCharCode(...bytes.subarray(offset, offset + 32768));
    }
    url.searchParams.delete('__browser');
    const payload = {
      method:event.request.method,
      path:(launch ? url.pathname.slice('/play/vtt'.length) : url.pathname) + url.search,
      contentType:event.request.headers.get('content-type'),
      headers:Object.fromEntries(event.request.headers), body:btoa(body),
      browserOwner:owner,
    };
    const channel = new MessageChannel();
    const result = await new Promise((resolve, reject) => {
      const timeout = setTimeout(() => { channel.port1.close(); reject(new Error('Local Python request timed out.')); }, 120000);
      channel.port1.onmessage = ({data}) => {
        clearTimeout(timeout); channel.port1.close();
        data.error ? reject(new Error(data.error)) : resolve(data.result);
      };
      parent.postMessage({type:'http',payload}, [channel.port2]);
    });
    const content = Uint8Array.from(atob(result.body), c => c.charCodeAt(0));
    return new Response([204,205,304].includes(result.status) ? null : content,
      {status:result.status,headers:result.headers});
  })().catch(error => new Response(String(error), {status:503,headers:{'Content-Type':'text/plain'}})));
});
