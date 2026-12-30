// Worker de Cloudflare: equivalente al `location /api/` de nginx.conf.
// Reenvía /api/* al backend (quitando el prefijo /api) y sirve la SPA para el resto.
export default {
  async fetch(request, env) {
    const url = new URL(request.url)

    if (url.pathname === '/api' || url.pathname.startsWith('/api/')) {
      if (!env.API_ORIGIN) {
        return new Response('API_ORIGIN no está configurada', { status: 500 })
      }
      const path = url.pathname.replace(/^\/api/, '') || '/'
      const target = new URL(path + url.search, env.API_ORIGIN)
      return fetch(new Request(target, request))
    }

    return env.ASSETS.fetch(request)
  },
}
