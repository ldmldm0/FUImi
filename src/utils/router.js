/**
 * Enrutamiento interno por hash para Fiumi Connect (100% compatible con GitHub Pages y cPanel).
 * FASE 1 activas: '/', '/call-center', '/chatbot', '/blog', '/blog/:slug'
 * Fases siguientes listas: '/chat-multiagente', '/llamadas-ia', '/mensajeria', '/b2b', '/crm', '/apps-web'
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

export const PLACEHOLDER_ROUTES = {
  '/chat-multiagente': {
    serviceId: 'chat-multiagente',
    phase: { es: 'Próxima fase · Módulo ampliado', en: 'Upcoming phase · Extended module' },
    title: { es: 'Chat Multiagente', en: 'Multi-Agent Chat' },
    subtitle: {
      es: 'Centralización multicanal de WhatsApp oficial y convencional con distribución automática de carga y tablero de supervisor en tiempo real.',
      en: 'Omnichannel centralization of official and conventional WhatsApp with automatic load balancing and live supervisor dashboards.',
    },
  },
  '/llamadas-ia': {
    serviceId: 'llamadas-ia-auditoria',
    phase: { es: 'Próxima fase · Módulo ampliado', en: 'Upcoming phase · Extended module' },
    title: { es: 'Llamadas con IA & Auditoría de Calidad', en: 'AI Voice Calls & Quality Auditing' },
    subtitle: {
      es: 'Agentes de voz automatizados y plataforma de auditoría inteligente del 100% de las llamadas con análisis de guion, sentimiento y KPIs.',
      en: 'Automated AI voice agents and 100% AI call quality auditing covering script adherence, caller sentiment, and KPIs.',
    },
  },
  '/mensajeria': {
    serviceId: 'mensajeria-masiva',
    phase: { es: 'Próxima fase · Módulo ampliado', en: 'Upcoming phase · Extended module' },
    title: { es: 'Mensajería Masiva (SMS, Audios y Email)', en: 'Enterprise Bulk Messaging (SMS, Voice & Email)' },
    subtitle: {
      es: 'Envíos inmediatos o programados de SMS masivos, Audios Masivos automatizados y E-mail Masivo con diseño HTML.',
      en: 'Immediate or scheduled Bulk SMS, Automated Voice Drops, and Bulk HTML Email campaigns.',
    },
  },
  '/b2b': {
    serviceId: 'prospekta-b2b',
    phase: { es: 'Próxima fase · Módulo ampliado', en: 'Upcoming phase · Extended module' },
    title: { es: 'Prospekta B2B & Inteligencia Comercial', en: 'Prospekta B2B & Commercial Intelligence' },
    subtitle: {
      es: 'Bases de datos de tomadores de decisión B2B investigadas, validadas telefónicamente y con correos corporativos verificados.',
      en: 'Researched, phone-confirmed B2B decision-maker databases with technically verified corporate emails.',
    },
  },
  '/crm': {
    serviceId: 'crms-automatizaciones',
    phase: { es: 'Próxima fase · Módulo ampliado', en: 'Upcoming phase · Extended module' },
    title: { es: 'CRMs Personalizados & Automatizaciones', en: 'Custom CRMs & Workflow Automation' },
    subtitle: {
      es: 'Desarrollo de CRMs propios conectados con WhatsApp API, webhooks, formularios web y reportes gerenciales a la medida.',
      en: 'Custom CRMs built around your exact sales & operations workflows with WhatsApp API, webhooks, and live reporting.',
    },
  },
  '/apps-web': {
    serviceId: 'crms-automatizaciones',
    phase: { es: 'Próxima fase · Módulo ampliado', en: 'Upcoming phase · Extended module' },
    title: { es: 'Apps Web & Plataformas Corporativas a la Medida', en: 'Custom Web Apps & Enterprise Portals' },
    subtitle: {
      es: 'Desarrollo de aplicaciones web B2B, portales de autogestión, tableros operativos e integraciones con APIs e Inteligencia Artificial.',
      en: 'Bespoke B2B web applications, self-service customer portals, operational dashboards, and AI/API integrations.',
    },
  },
}

const VALID_STATIC_ROUTES = new Set([
  '/',
  '/call-center',
  '/chatbot',
  '/blog',
  '/chat-multiagente',
  '/llamadas-ia',
  '/mensajeria',
  '/b2b',
  '/crm',
  '/apps-web',
])

export function parseHashRoute(hashStr = '') {
  const raw = (hashStr || '').replace(/^#/, '')

  if (!raw || raw === '/' || raw === 'inicio') {
    return { path: '/', blogSlug: null, sectionAnchor: null }
  }

  // Handle subpage routes: #/call-center, #/blog/slug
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
