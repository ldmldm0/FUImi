export const FIUMI_WEBHOOK_URL =
  'https://b2b-n8n.c4adol.easypanel.host/webhook/fiumi-chatbot'

const SESSION_KEY = 'fiumi_session_id_v1'

export function getSessionId() {
  try {
    let id = localStorage.getItem(SESSION_KEY)
    if (!id) {
      id = `fiumi_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`
      localStorage.setItem(SESSION_KEY, id)
    }
    return id
  } catch {
    return `fiumi_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`
  }
}

/**
 * Send a chat message or "Consultar con IA" prompt to the Fiumi Connect webhook.
 */
export async function sendChatWebhook({ mensaje, seccion = 'General', idioma = 'es' }) {
  const payload = {
    origen: 'chat',
    session_id: getSessionId(),
    evento: 'mensaje',
    mensaje,
    seccion,
    idioma,
    url: typeof window !== 'undefined' ? window.location.href : 'https://fiumiconnect.com/',
  }

  const res = await fetch(FIUMI_WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  if (!res.ok) {
    throw new Error(`Webhook HTTP ${res.status}`)
  }

  const text = await res.text()
  if (!text) {
    return { respuesta: '' }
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
    return { ...obj, respuesta: reply }
  } catch {
    return { respuesta: text }
  }
}

/**
 * Submit a lead from the Contact / Demo modal or the Footer Contact form.
 */
export async function submitContactWebhook({
  nombre,
  empresa,
  email,
  telefono,
  servicio,
  que_vende,
  idioma = 'es',
  seccion = 'Contacto / Demo',
}) {
  const payload = {
    origen: 'formulario_web',
    session_id: getSessionId(),
    nombre: nombre.trim(),
    empresa: empresa.trim(),
    email: email.trim(),
    telefono: telefono.trim(),
    servicio: servicio.trim(),
    que_vende: que_vende.trim(),
    idioma,
    seccion,
    url: typeof window !== 'undefined' ? window.location.href : 'https://fiumiconnect.com/',
  }

  const res = await fetch(FIUMI_WEBHOOK_URL, {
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
