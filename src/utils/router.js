/**
 * Enrutamiento interno por hash para Fiumi Connect (100% compatible con GitHub Pages y cPanel).
 * Todas las 10 rutas principales + /blog/:slug están 100% completas y activas (Fases 1, 2 y 3).
 */

export const SERVICE_ID_TO_ROUTE = {
  'chat-multiagente': '/chat-multiagente',
  'agentes-ia-chatbots': '/chatbot',
  'llamadas-ia-auditoria': '/llamadas-ia',
  'prospekta-b2b': '/b2b',
  'crms-automatizaciones': '/crm',
  'call-center': '/call-center',
  'mensajeria-masiva': '/mensajeria',
  'apps-web': '/apps-web',
}

const VALID_STATIC_ROUTES = new Set([
  '/',
  '/call-center',
  '/chat-multiagente',
  '/chatbot',
  '/llamadas-ia',
  '/mensajeria',
  '/b2b',
  '/crm',
  '/apps-web',
  '/blog',
])

export function parseHashRoute(hashStr = '') {
  const raw = (hashStr || '').replace(/^#/, '')

  if (!raw || raw === '/' || raw === 'inicio') {
    return { path: '/', blogSlug: null, sectionAnchor: null }
  }

  if (raw.startsWith('/')) {
    const [pathPart] = raw.split('?')
    const cleanPath = pathPart.replace(/\/+$/, '') || '/'

    if (cleanPath.startsWith('/blog/')) {
      const slug = decodeURIComponent(cleanPath.slice('/blog/'.length))
      if (slug) {
        return { path: '/blog-article', blogSlug: slug, sectionAnchor: null }
      }
      return { path: '/blog', blogSlug: null, sectionAnchor: null }
    }

    if (VALID_STATIC_ROUTES.has(cleanPath)) {
      return { path: cleanPath, blogSlug: null, sectionAnchor: null }
    }

    return { path: '/', blogSlug: null, sectionAnchor: null }
  }

  // Legacy in-page anchors on Home (#soluciones, #clientes, #contacto, #call-center, etc.)
  return { path: '/', blogSlug: null, sectionAnchor: raw }
}

export function navigateToRoute(path) {
  const target = path.startsWith('#') ? path : `#${path.startsWith('/') ? path : `/${path}`}`
  if (typeof window !== 'undefined') {
    if (window.location.hash !== target) {
      window.location.hash = target
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }
}
