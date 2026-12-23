const liveOrigin = 'https://sunny-product-finder.steven-peace.chatgpt.site';
const imagePath = /^\/api\/(catalog-images\/[a-z0-9-]+\/[a-z0-9_.-]+\.(jpg|png|webp)|assets\/[a-f0-9-]+\.(jpg|png|webp))$/i;

export function reviewWorker(app, drafts = {}, upstream = fetch) {
  return {
    async fetch(request, env) {
      const { pathname } = new URL(request.url);
      if (pathname === '/api/session') {
        const response = await app.fetch(request, env);
        if (!response.ok) return response;
        const session = await response.json();
        return Response.json({ ...session, canWrite: false, practice: false });
      }
      if (request.method !== 'GET' && (pathname.startsWith('/api/items') || pathname.startsWith('/api/assets'))) {
        return Response.json({ error: 'Catalog edits for review are prepared as draft data.' }, { status: 403 });
      }
      if (request.method === 'GET' && (pathname === '/api/items' || imagePath.test(pathname))) {
        try {
          const response = await upstream(liveOrigin + pathname, { method: 'GET', redirect: 'error' });
          if (pathname !== '/api/items') {
            if (response.status === 404) return app.fetch(request, env);
            return new Response(response.body, {
              status: response.status,
              headers: { 'Content-Type': response.headers.get('Content-Type') || 'application/octet-stream' }
            });
          }
          if (!response.ok) throw Error('Live catalog unavailable');
          const products = await response.json();
          if (!Array.isArray(products)) throw Error('Unexpected catalog response');
          const existingIds = new Set(products.map(product => product.id));
          const additions = Object.entries(drafts).filter(([id, product]) =>
            !existingIds.has(id) && product.id === id && product.sku && product.name && product.category
          ).map(([, product]) => product);
          return Response.json([...products.map(product => ({ ...product, ...drafts[product.id], id: product.id })), ...additions], {
            headers: { 'Cache-Control': 'no-store' }
          });
        } catch {
          return Response.json({ error: 'Could not load the live catalog for review.' }, { status: 502 });
        }
      }
      return app.fetch(request, env);
    }
  };
}
