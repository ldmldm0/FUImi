/**
 * Configuración centralizada de Webhooks de Fiumi Connect (n8n + Memoria en Postgres).
 * Modifica PROACTIVE_CONTEXT_WEBHOOK_URL en este único lugar si deseas apuntar
 * el registro de contexto proactivo a un flujo dedicado en n8n.
 */
export const MAIN_AGENT_WEBHOOK_URL =
  'https://b2b-n8n.c4adol.easypanel.host/webhook/fiumi-chatbot'

export const PROACTIVE_CONTEXT_WEBHOOK_URL =
  import.meta.env?.VITE_PROACTIVE_CONTEXT_WEBHOOK_URL ||
  'https://b2b-n8n.c4adol.easypanel.host/webhook/fiumi-chatbot'

// Export alias para compatibilidad
export const FIUMI_WEBHOOK_URL = MAIN_AGENT_WEBHOOK_URL

const SESSION_UUID_KEY = 'fiumi_session_uuid_v1'
const SENT_PROACTIVE_KEY = 'fiumi_proactive_sent_v1'
const LAST_ASSISTANT_CONTEXT_KEY = 'fiumi_last_assistant_context_v1'

let lastProactiveSignature = ''

export function saveLastAssistantContext(text) {
  const clean = (text || '').trim()
  if (!clean) return
  try {
    sessionStorage.setItem(LAST_ASSISTANT_CONTEXT_KEY, clean)
  } catch {
    // ignore storage errors
  }
}

export function getLastAssistantContext() {
  try {
    return (sessionStorage.getItem(LAST_ASSISTANT_CONTEXT_KEY) || '').trim()
  } catch {
    return ''
  }
}

function generateUUIDv4() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0
    const v = c === 'x' ? r : (r & 0x3) | 0x8
    return v.toString(16)
  })
}

/**
 * Obtiene o crea un UUID v4 persistente en localStorage para sincronizar
 * la memoria conversacional entre mensajes proactivos y respuestas en Postgres.
 */
export function getSessionId() {
  try {
    let id = localStorage.getItem(SESSION_UUID_KEY)
    if (!id) {
      id = generateUUIDv4()
      localStorage.setItem(SESSION_UUID_KEY, id)
    }
    return id
  } catch {
    return generateUUIDv4()
  }
}

/**
 * Genera y guarda un nuevo session_id cuando el usuario retoma el chat
 * después de un cierre por inactividad.
 */
export function resetSessionId() {
  const newId = generateUUIDv4()
  try {
    localStorage.setItem(SESSION_UUID_KEY, newId)
  } catch {
    // ignore storage errors
  }
  return newId
}

function getSentSet() {
  try {
    const raw = sessionStorage.getItem(SENT_PROACTIVE_KEY)
    const arr = raw ? JSON.parse(raw) : []
    return new Set(Array.isArray(arr) ? arr : [])
  } catch {
    return new Set()
  }
}

function saveSentSet(set) {
  try {
    sessionStorage.setItem(SENT_PROACTIVE_KEY, JSON.stringify(Array.from(set).slice(-60)))
  } catch {
    // ignore storage errors
  }
}

export function reserveProactiveSignature({
  message,
  page,
  section,
  service = '',
  force = false,
}) {
  const sessionId = getSessionId()
  const cleanMessage = (message || '').trim()
  if (!cleanMessage) return { allowed: false, sessionId }

  const resolvedPage =
    page ||
    (typeof window !== 'undefined' ? window.location.hash || '#/' : '#/')
  const resolvedSection = section || 'Inicio'
  const resolvedService = service || ''

  const signature = `${sessionId}::${resolvedPage}::${resolvedSection}::${resolvedService}::${cleanMessage}`
  const sentSet = getSentSet()

  if (signature === lastProactiveSignature || (!force && sentSet.has(signature))) {
    return { allowed: false, duplicate: true, sessionId }
  }

  lastProactiveSignature = signature
  sentSet.add(signature)
  saveSentSet(sentSet)

  return {
    allowed: true,
    sessionId,
    resolvedPage,
    resolvedSection,
    resolvedService,
    cleanMessage,
  }
}

/**
 * Envía el contexto proactivo al webhook de n8n para registrarlo en Postgres
 * antes de que el usuario responda. Incluye protección anti-duplicados.
 */
export async function sendProactiveContextWebhook({
  message,
  page,
  section,
  service = '',
  force = false,
  alreadyReserved = false,
}) {
  let meta
  if (alreadyReserved) {
    meta = {
      allowed: true,
      sessionId: getSessionId(),
      resolvedPage:
        page ||
        (typeof window !== 'undefined' ? window.location.hash || '#/' : '#/'),
      resolvedSection: section || 'Inicio',
      resolvedService: service || '',
      cleanMessage: (message || '').trim(),
    }
  } else {
    meta = reserveProactiveSignature({ message, page, section, service, force })
    if (!meta.allowed) {
      return { skipped: true, duplicate: Boolean(meta.duplicate), sessionId: meta.sessionId }
    }
  }

  saveLastAssistantContext(meta.cleanMessage)

  const payload = {
    event: 'proactive_message_sent',
    sessionId: meta.sessionId,
    role: 'assistant',
    message: meta.cleanMessage,
    context: {
      page: meta.resolvedPage,
      section: meta.resolvedSection,
      service: meta.resolvedService,
    },
    timestamp: new Date().toISOString(),
  }

  try {
    const res = await fetch(PROACTIVE_CONTEXT_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    return { ok: res.ok, status: res.status, sessionId: meta.sessionId, payload }
  } catch (err) {
    return { ok: false, error: err?.message || 'network_error', sessionId: meta.sessionId, payload }
  }
}

/**
 * Envía el mensaje del usuario al agente principal en n8n incluyendo siempre
 * el campo `contexto_previo` con el último mensaje visible del asistente.
 */
export async function sendChatWebhook({
  mensaje,
  contexto_previo = '',
  seccion = 'General',
  idioma = 'es',
  page = '',
  service = '',
}) {
  const sessionId = getSessionId()
  const resolvedPage =
    page ||
    (typeof window !== 'undefined' ? window.location.hash || '#/' : '#/')
  const resolvedContextoPrevio = (
    contexto_previo || getLastAssistantContext() || ''
  ).trim()

  const payload = {
    origen: 'chat',
    session_id: sessionId,
    sessionId,
    evento: 'mensaje',
    mensaje,
    contexto_previo: resolvedContextoPrevio,
    seccion,
    url: typeof window !== 'undefined' ? window.location.href : 'https://fiumiconnect.com/',
    idioma,
    context: {
      page: resolvedPage,
      section: seccion,
      service,
    },
    timestamp: new Date().toISOString(),
  }

  const res = await fetch(MAIN_AGENT_WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  if (!res.ok) {
    throw new Error(`Webhook HTTP ${res.status}`)
  }

  const text = await res.text()
  if (!text) {
    return { respuesta: '', mensajes: [] }
  }

  try {
    const parsed = JSON.parse(text)
    const obj = Array.isArray(parsed) ? parsed[0] || {} : parsed
    const reply =
      obj.respuesta ??
      obj.response ??
      obj.output ??
      obj.message ??
      obj.text ??
      (typeof obj === 'string' ? obj : '')
    const mensajes = Array.isArray(obj.mensajes)
      ? obj.mensajes
          .map((item) => (typeof item === 'string' ? item.trim() : ''))
          .filter(Boolean)
      : []
    return { ...obj, respuesta: reply, mensajes }
  } catch {
    return { respuesta: text, mensajes: [] }
  }
}

/**
 * Envía en segundo plano el evento `cierre_inactividad` tras 3 minutos sin
 * actividad (o al cerrar/ocultar la pestaña). Nunca lanza errores visibles.
 */
export function sendInactivityCloseWebhook({
  seccion = 'General',
  idioma = 'es',
  useBeacon = false,
} = {}) {
  const sessionId = getSessionId()
  const payload = {
    origen: 'chat',
    session_id: sessionId,
    evento: 'cierre_inactividad',
    mensaje: '',
    seccion,
    url: typeof window !== 'undefined' ? window.location.href : 'https://fiumiconnect.com/',
    idioma,
  }
  const body = JSON.stringify(payload)

  try {
    if (typeof fetch === 'function') {
      fetch(MAIN_AGENT_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
        keepalive: true,
      }).catch(() => {
        // Silent background close — never surface errors to UI
      })
      return payload
    }
  } catch {
    // Fallback below if synchronous fetch throws during unload
  }

  if (useBeacon && typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
    try {
      const blob = new Blob([body], { type: 'application/json' })
      navigator.sendBeacon(MAIN_AGENT_WEBHOOK_URL, blob)
    } catch {
      // Silent background close
    }
  }

  return payload
}

/**
 * Envía leads de TODOS los formularios web ("Pide un demo", "Contacto", "Cotiza tu campaña", etc.)
 * al webhook principal de Fiumi Connect.
 */
export async function submitContactWebhook({
  nombre = '',
  empresa = '',
  email = '',
  telefono = '',
  servicio = '',
  mensaje = '',
  que_vende = '',
  idioma = 'es',
  seccion = '',
}) {
  const sessionId = getSessionId()
  const currentRouteOrHash =
    typeof window !== 'undefined'
      ? window.location.hash || window.location.pathname || '#/'
      : seccion || '#/'
  const cleanMessage = (mensaje || que_vende || '').trim()

  const payload = {
    origen: 'formulario_web',
    session_id: sessionId,
    nombre: nombre.trim(),
    empresa: empresa.trim(),
    email: email.trim(),
    telefono: telefono.trim(),
    servicio: servicio.trim(),
    mensaje: cleanMessage,
    seccion: currentRouteOrHash,
    url: typeof window !== 'undefined' ? window.location.href : 'https://fiumiconnect.com/',
    idioma,
  }

  const res = await fetch(MAIN_AGENT_WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  if (!res.ok) {
    throw new Error(`Webhook HTTP ${res.status}`)
  }

  const text = await res.text()
  if (!text) {
    return { ok: true }
  }

  try {
    const parsed = JSON.parse(text)
    const obj = Array.isArray(parsed) ? parsed[0] || {} : parsed
    const isOk = obj.ok === true || (obj.ok !== false && res.ok)
    return { ...obj, ok: isOk }
  } catch {
    return { ok: true, respuesta: text }
  }
}
