import { useCallback, useEffect, useRef, useState } from 'react'
import { X, Send, Sparkles, Loader2 } from 'lucide-react'
import { CONTACT_INFO } from '../data/translations'
import {
  sendChatWebhook,
  sendProactiveContextWebhook,
  sendInactivityCloseWebhook,
  reserveProactiveSignature,
  saveLastAssistantContext,
  getLastAssistantContext,
  getSessionId,
  resetSessionId,
  loadChatSession,
  saveChatSession,
} from '../utils/webhook'

const INACTIVITY_TIMEOUT_MS = 3 * 60 * 1000 // 3 minutos (180 segundos)
const MESSAGE_DEBOUNCE_MS = 6000 // 6 segundos de buffer/debounce antes del POST

function getProactiveCopyForContext(routePath, sectionName, lang) {
  if (routePath === '/call-center' || sectionName === 'Servicios de Call Center') {
    return {
      section: sectionName || 'Call Center',
      service: 'Call Center Inbound & Outbound',
      message:
        lang === 'es'
          ? '¿Necesitas apoyo con Call Center Inbound o Outbound? Puedo contarte cómo medimos indicadores por campaña, supervisión y grabación del 100%.'
          : 'Looking for Inbound or Outbound Call Center support? I can share how we structure campaign KPIs, live supervision, and 100% call recording.',
    }
  }
  if (routePath === '/chatbot' || sectionName === 'Tipos de Chatbots') {
    return {
      section: sectionName || 'Chatbot',
      service: 'Chatbots 24/7',
      message:
        lang === 'es'
          ? '¿Te gustaría saber cuál de nuestros 5 Chatbots (Menú, Encuestas, Pedidos, Cobranzas o Citas Médicas) se adapta mejor a tu empresa?'
          : 'Would you like to see which of our 5 Chatbots (Menu, Surveys, Orders, Collections, or Medical Scheduling) fits your business best?',
    }
  }
  if (routePath === '/blog' || routePath === '/blog-article') {
    return {
      section: sectionName || 'Blog',
      service: 'Consultoría B2B',
      message:
        lang === 'es'
          ? '¿Algún tema del Blog te llamó la atención? Pregúntame cómo aplicamos esa estrategia en Fiumi Connect.'
          : 'Did a Blog guide catch your interest? Ask me how Fiumi Connect implements that framework for B2B teams.',
    }
  }
  if (routePath === '/chat-multiagente' || sectionName === 'Pilares Chat Multiagente') {
    return {
      section: sectionName || 'Chat Multiagente',
      service: 'Chat Multiagente',
      message:
        lang === 'es'
          ? '¿Quieres centralizar WhatsApp, Instagram, Facebook y Chat Web en un solo panel? Cuéntame cuántos asesores tienes y te muestro cómo funciona.'
          : 'Want to centralize WhatsApp, Instagram, Facebook, and Web Chat in one workspace? Tell me your team size and I will share how it works.',
    }
  }
  if (routePath === '/mensajeria' || sectionName === 'Canales Mensajería Masiva') {
    return {
      section: sectionName || 'Mensajería Masiva',
      service: 'Mensajería Masiva',
      message:
        lang === 'es'
          ? '¿Necesitas enviar SMS doble vía, Audios masivos o E-mail Masivo HTML? Puedo ayudarte a elegir el canal ideal y calcular tu campaña.'
          : 'Planning two-way SMS, automated Mass Voice Drops, or Bulk HTML Email? I can help you pick the right channel and estimate your campaign.',
    }
  }
  if (routePath === '/b2b' || sectionName === 'Prospekta B2B' || sectionName === 'Metodología B2B') {
    return {
      section: sectionName || 'Prospekta B2B',
      service: 'Prospekta B2B & Inteligencia Comercial',
      message:
        lang === 'es'
          ? '¿Buscas tomadores de decisión B2B con correos corporativos verificados? Cuéntame tu país, sector y cargo objetivo para orientarte con Prospekta B2B.'
          : 'Looking for B2B decision-makers with verified corporate emails? Share your target country, industry, and seniority to explore Prospekta B2B.',
    }
  }
  if (routePath === '/llamadas-ia' || sectionName === 'Casos de Uso Llamadas IA') {
    return {
      section: sectionName || 'Llamadas IA',
      service: 'Llamadas con IA & Análisis de Calidad',
      message:
        lang === 'es'
          ? '¿Te gustaría automatizar llamadas Inbound/Outbound con IA o analizar la calidad del 100% de tu operación evaluando sentimiento y guion?'
          : 'Would you like to explore automated Inbound/Outbound AI voice calls or 100% AI call quality analysis with sentiment and script scoring?',
    }
  }
  if (routePath === '/crm' || sectionName === 'Simulador Interactivo CRM') {
    return {
      section: sectionName || 'CRM Personalizado',
      service: 'CRM Personalizado',
      message:
        lang === 'es'
          ? 'Elige una industria en el simulador de CRM para explorar en vivo las pantallas de llamadas, contactos, etiquetas y configuración del asistente.'
          : 'Select an industry in our CRM simulator to explore live screens for calls, contacts, tags, and assistant Q&A configuration.',
    }
  }
  if (routePath === '/apps-web' || sectionName === 'Galería Apps Web') {
    return {
      section: sectionName || 'Apps Web',
      service: 'Desarrollo de Aplicaciones Web',
      message:
        lang === 'es'
          ? 'Cada aplicación web que desarrollamos es 100% personalizada. ¿Buscas una mini-tienda online, portal de clientes, blog corporativo o panel administrativo?'
          : 'Every web app we build is 100% custom. Are you looking for an online mini-store, client portal, corporate blog, or operations dashboard?',
    }
  }
  return null
}

export default function FloatingWidgets({
  lang,
  t,
  currentRoute,
  chatOpen,
  setChatOpen,
  pendingPrompt,
  clearPendingPrompt,
}) {
  // Read & validate persisted session once at widget mount
  const initialSessionRef = useRef(null)
  if (initialSessionRef.current === null) {
    initialSessionRef.current = loadChatSession(INACTIVITY_TIMEOUT_MS)
  }
  const initialSession = initialSessionRef.current

  const [messages, setMessages] = useState(() =>
    initialSession.restored && Array.isArray(initialSession.messages)
      ? initialSession.messages
      : [{ id: 'welcome', role: 'assistant', isWelcome: true }]
  )
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [isBuffering, setIsBuffering] = useState(false)
  const [activeContext, setActiveContext] = useState({
    page: '#/',
    section: 'Inicio',
    service: '',
  })
  const [proactiveBanner, setProactiveBanner] = useState(null)

  const scrollRef = useRef(null)
  const inputRef = useRef(null)
  const lastLocalProactiveRef = useRef('')
  const lastAssistantMessageRef = useRef(
    initialSession.restored && initialSession.contexto_previo
      ? initialSession.contexto_previo
      : getLastAssistantContext()
  )
  const messagesRef = useRef(messages)
  const isMountedRef = useRef(true)

  // In-memory message debounce buffer (4s) — never persisted to localStorage, no setInterval
  const pendingMessagesRef = useRef([])
  const debounceTimerRef = useRef(null)
  const bufferedContextRef = useRef(null)
  const isSendingRef = useRef(false)

  // Inactivity close timer state (3 min / 180s)
  const hasUserSentMessageRef = useRef(
    initialSession.restored
      ? initialSession.messages.some((m) => m && m.role === 'user')
      : false
  )
  const sessionClosedRef = useRef(false)
  const inactivityTimerRef = useRef(null)
  const lastUserActivityAtRef = useRef(
    initialSession.restored ? initialSession.last_activity : 0
  )
  const hiddenSinceRef = useRef(null)
  const activeContextRef = useRef(activeContext)
  const langRef = useRef(lang)

  const persistSession = useCallback(
    ({
      nextMessages,
      nextLastActivity,
      nextCerrada,
      nextContextoPrevio,
    } = {}) => {
      const resolvedMessages = nextMessages ?? messagesRef.current
      const resolvedActivity =
        nextLastActivity ?? (lastUserActivityAtRef.current || Date.now())
      const resolvedCerrada =
        nextCerrada !== undefined ? Boolean(nextCerrada) : sessionClosedRef.current
      const resolvedContext =
        nextContextoPrevio !== undefined
          ? nextContextoPrevio
          : lastAssistantMessageRef.current || getLastAssistantContext() || ''

      saveChatSession({
        session_id: getSessionId(),
        messages: resolvedMessages,
        last_activity: resolvedActivity,
        cerrada: resolvedCerrada,
        contexto_previo: resolvedContext,
      })
    },
    []
  )

  useEffect(() => {
    messagesRef.current = messages
  }, [messages])

  useEffect(() => {
    activeContextRef.current = activeContext
  }, [activeContext])

  useEffect(() => {
    langRef.current = lang
  }, [lang])

  useEffect(() => {
    isMountedRef.current = true
    return () => {
      isMountedRef.current = false
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current)
        debounceTimerRef.current = null
      }
      pendingMessagesRef.current = []
    }
  }, [])

  const triggerInactivityClose = useCallback(
    ({ useBeacon = false } = {}) => {
      if (!hasUserSentMessageRef.current || sessionClosedRef.current) return
      sessionClosedRef.current = true
      if (inactivityTimerRef.current) {
        clearTimeout(inactivityTimerRef.current)
        inactivityTimerRef.current = null
      }
      persistSession({
        nextCerrada: true,
        nextLastActivity: lastUserActivityAtRef.current || Date.now(),
      })
      sendInactivityCloseWebhook({
        seccion: activeContextRef.current?.section || 'General',
        idioma: langRef.current || 'es',
        useBeacon,
      })
    },
    [persistSession]
  )

  const scheduleInactivityTimer = useCallback(
    (delayMs) => {
      if (inactivityTimerRef.current) {
        clearTimeout(inactivityTimerRef.current)
        inactivityTimerRef.current = null
      }
      inactivityTimerRef.current = setTimeout(() => {
        triggerInactivityClose({ useBeacon: false })
      }, Math.max(0, delayMs))
    },
    [triggerInactivityClose]
  )

  const resetInactivityTimer = useCallback(() => {
    lastUserActivityAtRef.current = Date.now()
    scheduleInactivityTimer(INACTIVITY_TIMEOUT_MS)
  }, [scheduleInactivityTimer])

  // If a valid active session was restored from localStorage, resume timer for the exact remaining time
  useEffect(() => {
    if (
      initialSession.restored &&
      hasUserSentMessageRef.current &&
      !sessionClosedRef.current
    ) {
      scheduleInactivityTimer(initialSession.remainingMs)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Fire silent inactivity close on prolonged hidden tab or unload when already idle >= 3 min
  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return

    const handleUnload = () => {
      // Do not close active sessions on F5 reload; only close if already past inactivity window
      if (
        hasUserSentMessageRef.current &&
        !sessionClosedRef.current &&
        lastUserActivityAtRef.current > 0 &&
        Date.now() - lastUserActivityAtRef.current >= INACTIVITY_TIMEOUT_MS
      ) {
        triggerInactivityClose({ useBeacon: true })
      }
    }

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        hiddenSinceRef.current = Date.now()
        if (
          hasUserSentMessageRef.current &&
          !sessionClosedRef.current &&
          lastUserActivityAtRef.current > 0 &&
          Date.now() - lastUserActivityAtRef.current >= INACTIVITY_TIMEOUT_MS
        ) {
          triggerInactivityClose({ useBeacon: true })
        }
      } else if (document.visibilityState === 'visible') {
        const now = Date.now()
        const idleTooLong =
          lastUserActivityAtRef.current > 0 &&
          now - lastUserActivityAtRef.current >= INACTIVITY_TIMEOUT_MS
        const hiddenTooLong =
          hiddenSinceRef.current !== null &&
          now - hiddenSinceRef.current >= INACTIVITY_TIMEOUT_MS
        hiddenSinceRef.current = null

        if (hasUserSentMessageRef.current && !sessionClosedRef.current && (idleTooLong || hiddenTooLong)) {
          triggerInactivityClose({ useBeacon: false })
        }
      }
    }

    window.addEventListener('beforeunload', handleUnload)
    window.addEventListener('pagehide', handleUnload)
    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      window.removeEventListener('beforeunload', handleUnload)
      window.removeEventListener('pagehide', handleUnload)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      if (inactivityTimerRef.current) {
        clearTimeout(inactivityTimerRef.current)
        inactivityTimerRef.current = null
      }
    }
  }, [triggerInactivityClose])

  const isTyping = isBuffering || loading

  // Auto-scroll to latest message
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isTyping, chatOpen])

  // Clear stale proactive toast whenever route or language changes
  useEffect(() => {
    setProactiveBanner(null)
  }, [currentRoute, lang])

  /**
   * Core proactive trigger:
   * 1. Persists the exact assistant/proactive message in ref + sessionStorage so
   *    `contexto_previo` is ALWAYS available when the user replies.
   * 2. Reserves anti-duplicate signature synchronously and displays the message
   *    immediately in the chat UI (and banner if closed).
   * 3. Sends POST to PROACTIVE_CONTEXT_WEBHOOK_URL in parallel.
   */
  const triggerProactiveAssistant = useCallback(
    ({ message, page, section, service = '', openWidget = false, force = false }) => {
      const cleanMsg = (message || '').trim()
      if (!cleanMsg) return

      // Always store the latest proactive/local assistant message immediately
      lastAssistantMessageRef.current = cleanMsg
      saveLastAssistantContext(cleanMsg)

      const resolvedPage =
        page ||
        (typeof window !== 'undefined' ? window.location.hash || `#${currentRoute}` : `#${currentRoute}`)
      const resolvedSection = section || 'General'
      const localKey = `${resolvedPage}::${resolvedSection}::${service}::${cleanMsg}`

      if (localKey === lastLocalProactiveRef.current && !force) {
        if (openWidget) setChatOpen(true)
        return
      }

      const reservation = reserveProactiveSignature({
        message: cleanMsg,
        page: resolvedPage,
        section: resolvedSection,
        service,
        force,
      })

      if (!reservation.allowed) {
        if (openWidget) setChatOpen(true)
        return
      }

      lastLocalProactiveRef.current = localKey
      setActiveContext({
        page: resolvedPage,
        section: resolvedSection,
        service,
      })

      // 1. Show message immediately in the chat UI and persist session
      setMessages((prev) => {
        const last = prev[prev.length - 1]
        if (last && last.role === 'assistant' && last.text === cleanMsg) {
          return prev
        }
        const nextList = [
          ...prev,
          {
            id: `proactive_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            role: 'assistant',
            text: cleanMsg,
            isProactive: true,
          },
        ]
        messagesRef.current = nextList
        const now = Date.now()
        if (!hasUserSentMessageRef.current) {
          lastUserActivityAtRef.current = now
        }
        persistSession({
          nextMessages: nextList,
          nextLastActivity: now,
          nextContextoPrevio: cleanMsg,
        })
        return nextList
      })

      if (openWidget) {
        setProactiveBanner(null)
        setChatOpen(true)
        setTimeout(() => {
          if (inputRef.current) inputRef.current.focus()
        }, 120)
      } else {
        setProactiveBanner({
          message: cleanMsg,
          section: resolvedSection,
          service,
        })
      }

      // 2. Sync to n8n / Postgres memory in parallel
      sendProactiveContextWebhook({
        message: cleanMsg,
        page: resolvedPage,
        section: resolvedSection,
        service,
        force,
        alreadyReserved: true,
      })
    },
    [currentRoute, setChatOpen, persistSession]
  )

  // Handle explicit "Consultar con IA" triggers OR live CRM Simulator module explanations
  useEffect(() => {
    if (!pendingPrompt) return
    const promptData = pendingPrompt
    clearPendingPrompt()

    const pageHash =
      typeof window !== 'undefined' ? window.location.hash || `#${currentRoute}` : `#${currentRoute}`

    const proactiveMsg =
      promptData.proactiveMessage ||
      (lang === 'es'
        ? `Veo que te interesa ${promptData.service || promptData.section || 'nuestras soluciones'}. ¿Te gustaría conocer alcance, integraciones y recibir una propuesta a la medida?`
        : `I see you are interested in ${promptData.service || promptData.section || 'our solutions'}. Would you like to review scope, integrations, and a tailored proposal?`)

    const shouldOpen = promptData.openWidget !== undefined ? promptData.openWidget : true

    triggerProactiveAssistant({
      message: proactiveMsg,
      page: pageHash,
      section: promptData.section || 'Consultar con IA',
      service: promptData.service || '',
      openWidget: shouldOpen || chatOpen,
      force: true,
    })
  }, [pendingPrompt, clearPendingPrompt, currentRoute, lang, chatOpen, triggerProactiveAssistant])

  // Automatic proactive trigger on subpage dwell (Call Center, Chatbot, Blog)
  useEffect(() => {
    const copy = getProactiveCopyForContext(currentRoute, '', lang)
    if (!copy) return

    const timer = setTimeout(() => {
      const pageHash =
        typeof window !== 'undefined' ? window.location.hash || `#${currentRoute}` : `#${currentRoute}`
      triggerProactiveAssistant({
        message: copy.message,
        page: pageHash,
        section: copy.section,
        service: copy.service,
        openWidget: false,
      })
    }, 4500)

    return () => clearTimeout(timer)
  }, [currentRoute, lang, triggerProactiveAssistant])

  // Automatic proactive trigger via scroll / active visible section on Home & subpages
  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return

    const targets = Array.from(document.querySelectorAll('[data-proactive-section]'))
    if (targets.length === 0) return

    let dwellTimer = null

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        if (!visible) return
        const sectionName = visible.target.getAttribute('data-proactive-section') || ''
        if (!sectionName) return

        const pageHash = window.location.hash || `#${currentRoute}`
        setActiveContext((prev) => ({
          ...prev,
          page: pageHash,
          section: sectionName,
        }))

        const copy = getProactiveCopyForContext(currentRoute, sectionName, lang)
        if (!copy) return

        if (dwellTimer) clearTimeout(dwellTimer)
        dwellTimer = setTimeout(() => {
          triggerProactiveAssistant({
            message: copy.message,
            page: pageHash,
            section: copy.section,
            service: copy.service,
            openWidget: false,
          })
        }, 3200)
      },
      { threshold: 0.45 }
    )

    targets.forEach((el) => observer.observe(el))

    return () => {
      if (dwellTimer) clearTimeout(dwellTimer)
      observer.disconnect()
    }
  }, [currentRoute, lang, triggerProactiveAssistant])

  function resolveLatestAssistantContext() {
    const history = messagesRef.current || []
    for (let i = history.length - 1; i >= 0; i -= 1) {
      const item = history[i]
      if (item && item.role === 'assistant' && !item.isError) {
        const text = item.isWelcome ? t.widgets.aiWelcome : item.text
        if (typeof text === 'string' && text.trim()) {
          return text.trim()
        }
      }
    }
    return (
      lastAssistantMessageRef.current ||
      proactiveBanner?.message ||
      getLastAssistantContext() ||
      t.widgets.aiWelcome ||
      ''
    ).trim()
  }

  async function flushPendingMessages() {
    debounceTimerRef.current = null

    if (isSendingRef.current) {
      // Wait for current request to finish; its finally block will reschedule cleanly
      return
    }

    if (pendingMessagesRef.current.length === 0) {
      if (isMountedRef.current) setIsBuffering(false)
      return
    }

    const mensajeCombinado = pendingMessagesRef.current.join('\n')
    // Empty the queue IMMEDIATELY BEFORE fetch to prevent duplicate sends or loops
    pendingMessagesRef.current = []

    const batchCtx = bufferedContextRef.current || {
      contextoPrevio: resolveLatestAssistantContext(),
      seccion: activeContextRef.current?.section || 'General',
      idioma: langRef.current || 'es',
      page:
        activeContextRef.current?.page ||
        (typeof window !== 'undefined' ? window.location.hash || '#/' : '#/'),
      service: activeContextRef.current?.service || '',
    }
    bufferedContextRef.current = null

    if (!mensajeCombinado.trim()) {
      if (isMountedRef.current) setIsBuffering(false)
      return
    }

    isSendingRef.current = true
    if (isMountedRef.current) {
      setIsBuffering(false)
      setLoading(true)
    }

    try {
      const data = await sendChatWebhook({
        mensaje: mensajeCombinado,
        contexto_previo: batchCtx.contextoPrevio,
        seccion: batchCtx.seccion,
        idioma: batchCtx.idioma,
        page: batchCtx.page,
        service: batchCtx.service,
      })

      const multiMessages =
        data && Array.isArray(data.mensajes)
          ? data.mensajes
              .map((part) => (typeof part === 'string' ? part.trim() : ''))
              .filter(Boolean)
          : []

      const bubblesToRender =
        multiMessages.length > 0
          ? multiMessages
          : [
              data && typeof data.respuesta === 'string' && data.respuesta.trim()
                ? data.respuesta.trim()
                : t.widgets.aiFallbackReply,
            ]

      for (let idx = 0; idx < bubblesToRender.length; idx += 1) {
        if (!isMountedRef.current) break
        const bubbleText = bubblesToRender[idx]
        const botActivityTs = Date.now()
        lastAssistantMessageRef.current = bubbleText
        saveLastAssistantContext(bubbleText)
        lastUserActivityAtRef.current = botActivityTs

        setMessages((prev) => {
          const nextList = [
            ...prev,
            {
              id: `a_${Date.now()}_${idx}_${Math.random().toString(36).slice(2, 6)}`,
              role: 'assistant',
              text: bubbleText,
            },
          ]
          messagesRef.current = nextList
          persistSession({
            nextMessages: nextList,
            nextLastActivity: botActivityTs,
            nextCerrada: sessionClosedRef.current,
            nextContextoPrevio: bubbleText,
          })
          return nextList
        })

        if (idx < bubblesToRender.length - 1) {
          await new Promise((resolve) => setTimeout(resolve, 650))
        }
      }
    } catch {
      if (isMountedRef.current) {
        setMessages((prev) => [
          ...prev,
          {
            id: `e_${Date.now()}`,
            role: 'assistant',
            isError: true,
          },
        ])
      }
    } finally {
      isSendingRef.current = false
      if (isMountedRef.current) {
        setLoading(false)
      }
      // If user queued new messages while the previous request was in flight, schedule a fresh debounce
      if (isMountedRef.current && pendingMessagesRef.current.length > 0 && !debounceTimerRef.current) {
        setIsBuffering(true)
        debounceTimerRef.current = setTimeout(() => {
          flushPendingMessages()
        }, MESSAGE_DEBOUNCE_MS)
      }
    }
  }

  function dispatchUserMessage(text) {
    const trimmed = text.trim()
    if (!trimmed) return

    // If previous session was already closed due to inactivity, create a brand-new session_id BEFORE sending
    if (sessionClosedRef.current) {
      resetSessionId()
      sessionClosedRef.current = false
    }

    hasUserSentMessageRef.current = true
    resetInactivityTimer()
    const userActivityTs = lastUserActivityAtRef.current || Date.now()

    // Capture the last visible assistant message BEFORE mutating UI state on the first message of the batch
    let currentContext = lastAssistantMessageRef.current || getLastAssistantContext() || ''
    if (pendingMessagesRef.current.length === 0) {
      const contextoPrevio = resolveLatestAssistantContext()
      if (contextoPrevio) {
        currentContext = contextoPrevio
        lastAssistantMessageRef.current = contextoPrevio
        saveLastAssistantContext(contextoPrevio)
      }
      bufferedContextRef.current = {
        contextoPrevio,
        seccion: activeContextRef.current?.section || 'General',
        idioma: langRef.current || 'es',
        page:
          activeContextRef.current?.page ||
          (typeof window !== 'undefined' ? window.location.hash || '#/' : '#/'),
        service: activeContextRef.current?.service || '',
      }
    }

    // 1. Display user's message bubble immediately in chat history and persist session
    const userMsg = {
      id: `u_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      role: 'user',
      text: trimmed,
    }
    setMessages((prev) => {
      const nextList = [...prev, userMsg]
      messagesRef.current = nextList
      persistSession({
        nextMessages: nextList,
        nextLastActivity: userActivityTs,
        nextCerrada: false,
        nextContextoPrevio: currentContext,
      })
      return nextList
    })
    setInput('')
    setProactiveBanner(null)

    // 2. Append to in-memory queue (never persisted in localStorage)
    pendingMessagesRef.current.push(trimmed)
    setIsBuffering(true)

    // 3. Reset 6-second debounce timer cleanly with clearTimeout + setTimeout
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current)
      debounceTimerRef.current = null
    }
    debounceTimerRef.current = setTimeout(() => {
      flushPendingMessages()
    }, MESSAGE_DEBOUNCE_MS)
  }

  function restartDebounceTimerIfPending() {
    if (pendingMessagesRef.current.length === 0) return
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current)
      debounceTimerRef.current = null
    }
    debounceTimerRef.current = setTimeout(() => {
      flushPendingMessages()
    }, MESSAGE_DEBOUNCE_MS)
  }

  function handleInputChange(e) {
    setInput(e.target.value)
    restartDebounceTimerIfPending()
  }

  function handleSubmit(e) {
    e.preventDefault()
    dispatchUserMessage(input)
  }

  const lastMessage = messages[messages.length - 1]
  const showProactiveReplyChips =
    lastMessage && lastMessage.isProactive && !isTyping

  const proactiveReplyChips =
    lang === 'es'
      ? ['Sí, dame más datos', 'Quiero cotizar', 'Hablar con un especialista']
      : ['Yes, tell me more', 'Request pricing', 'Speak with a specialist']

  return (
    <>
      {/* Left-side Direct WhatsApp Floating Button (Persistent across ALL pages) */}
      <a
        id="floating-whatsapp-btn"
        href={CONTACT_INFO.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.widgets.whatsappAria}
        className="fixed bottom-4 left-4 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-[1.03] hover:bg-[#1ebe5d] focus:ring-2 focus:ring-[#25D366]/50 focus:outline-none sm:bottom-5 sm:left-5"
      >
        <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm5.82 14.01c-.25.7-1.44 1.34-2 1.42-.51.08-1.17.11-1.88-.12-.43-.14-.99-.32-1.71-.63-3.01-1.3-4.97-4.33-5.12-4.53-.15-.2-1.22-1.62-1.22-3.09 0-1.47.77-2.19 1.04-2.49.27-.3.6-.37.8-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.85 2.07.92 2.22.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.65-.07.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.07.12.07.72-.18 1.42z" />
        </svg>
        <span className="hidden sm:inline">{t.widgets.whatsappLabel}</span>
      </a>

      {/* Right-side Persistent Proactive AI Assistant Widget */}
      <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end sm:right-5 sm:bottom-5">
        {/* Non-intrusive proactive speech bubble when widget is minimized */}
        {!chatOpen && proactiveBanner && (
          <div
            id="fiumi-proactive-bubble"
            className="mb-2.5 w-[min(300px,calc(100vw-32px))] rounded-xl border border-slate-200 bg-white p-3.5 shadow-xl dark:border-slate-700 dark:bg-[#121e19]"
          >
            <div className="flex items-start justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  setProactiveBanner(null)
                  setChatOpen(true)
                }}
                className="cursor-pointer text-left text-xs leading-relaxed text-slate-700 hover:text-slate-950 dark:text-slate-200 dark:hover:text-white"
              >
                <span className="mb-1 block text-[10.5px] font-bold uppercase tracking-wider text-[#558b2f] dark:text-[#99c047]">
                  {t.widgets.aiHeaderTitle}
                </span>
                {proactiveBanner.message}
              </button>
              <button
                type="button"
                aria-label={t.services.close}
                onClick={() => setProactiveBanner(null)}
                className="shrink-0 cursor-pointer rounded p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}

        {chatOpen && (
          <section
            id="fiumi-ai-widget"
            aria-label={t.widgets.aiHeaderTitle}
            className="fiumi-chat-panel mb-3 flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700/90 dark:bg-[#101a16]"
          >
            {/* Compact Header */}
            <div className="flex shrink-0 items-center justify-between gap-2 bg-[#1e3a2f] px-4 py-3 text-white dark:bg-[#0b1310] dark:border-b dark:border-slate-800">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-1 shadow-xs ring-1 ring-white/30">
                  <img
                    id="ai-chat-header-logo"
                    src="./images/brand/favicon-192.jpg"
                    alt="Fiumi Connect"
                    className="h-full w-full object-contain"
                  />
                </span>
                <div className="min-w-0">
                  <div className="truncate font-display text-xs font-bold text-white sm:text-sm">
                    {t.widgets.aiHeaderTitle}
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-200/85">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#99c047]" />
                    <span className="truncate">{t.widgets.aiHeaderSubtitle}</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                id="ai-chat-close-btn"
                onClick={() => setChatOpen(false)}
                aria-label={t.widgets.aiCloseAria}
                className="inline-flex h-7.5 w-7.5 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Messages Area */}
            <div
              ref={scrollRef}
              className="fiumi-scroll flex-1 space-y-3 overflow-y-auto bg-[#f8fafc] px-3.5 py-3.5 dark:bg-[#0c1411]"
            >
              {messages.map((msg) => {
                const bodyText = msg.isWelcome
                  ? t.widgets.aiWelcome
                  : msg.isError
                    ? t.widgets.aiError
                    : msg.text

                const isUser = msg.role === 'user'

                return (
                  <div
                    key={msg.id}
                    className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap sm:text-[13px] ${
                        isUser
                          ? 'rounded-br-xs bg-[#1e3a2f] text-white dark:bg-[#7cb342] dark:text-[#0b110f] dark:font-medium'
                          : 'rounded-bl-xs border border-slate-200 bg-white text-slate-800 shadow-2xs dark:border-slate-700/80 dark:bg-[#16241f] dark:text-slate-100'
                      }`}
                    >
                      {bodyText}
                    </div>
                  </div>
                )
              })}

              {/* Quick reply chips after proactive prompt */}
              {showProactiveReplyChips && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {proactiveReplyChips.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => dispatchUserMessage(chip)}
                      className="cursor-pointer rounded-lg border border-[#7cb342]/50 bg-[#7cb342]/10 px-2.5 py-1.5 text-left text-[11.5px] font-semibold text-[#1e3a2f] transition-colors hover:bg-[#7cb342]/20 dark:border-[#99c047]/40 dark:bg-[#7cb342]/15 dark:text-[#99c047]"
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              )}

              {/* Quick suggestion chips on fresh conversation */}
              {messages.length === 1 && !isTyping && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {t.widgets.aiQuickPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => dispatchUserMessage(prompt)}
                      className="cursor-pointer rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-left text-[11.5px] font-medium text-slate-700 transition-colors hover:border-[#7cb342] hover:text-[#1e3a2f] dark:border-slate-700 dark:bg-[#15221d] dark:text-slate-200 dark:hover:border-[#99c047] dark:hover:text-[#99c047]"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="inline-flex items-center gap-2 rounded-xl rounded-bl-xs border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-600 dark:border-slate-700 dark:bg-[#16241f] dark:text-slate-300">
                    <Loader2 className="h-3.5 w-3.5 animate-spin text-[#7cb342]" />
                    <span>{t.widgets.aiTyping}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Compact Input Bar */}
            <form
              onSubmit={handleSubmit}
              className="flex shrink-0 items-center gap-2 border-t border-slate-200 bg-white p-2.5 dark:border-slate-800 dark:bg-[#101a16]"
            >
              <input
                ref={inputRef}
                id="ai-chat-input"
                type="text"
                value={input}
                onChange={handleInputChange}
                onInput={restartDebounceTimerIfPending}
                placeholder={t.widgets.aiPlaceholder}
                className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#1e3a2f] focus:bg-white focus:outline-none sm:text-[13px] dark:border-slate-700 dark:bg-[#0b120f] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#99c047]"
              />
              <button
                id="ai-chat-send-btn"
                type="submit"
                disabled={!input.trim()}
                aria-label={t.widgets.aiSendAria}
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-[#1e3a2f] text-white transition-colors hover:bg-[#2d351f] disabled:cursor-not-allowed disabled:opacity-45 dark:bg-[#7cb342] dark:text-[#0b110f] dark:hover:bg-[#99c047]"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </section>
        )}

        {/* Launcher Button */}
        <button
          id="floating-ai-toggle-btn"
          type="button"
          onClick={() => {
            setProactiveBanner(null)
            setChatOpen((v) => !v)
          }}
          aria-label={t.widgets.aiButtonAria}
          aria-expanded={chatOpen}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#1e3a2f] px-4 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-[1.03] hover:bg-[#2d351f] focus:ring-2 focus:ring-[#7cb342]/50 focus:outline-none dark:bg-[#7cb342] dark:text-[#0b110f] dark:hover:bg-[#99c047]"
        >
          {chatOpen ? (
            <X className="h-4.5 w-4.5" />
          ) : (
            <Sparkles className="h-4.5 w-4.5 text-[#99c047] dark:text-[#0b110f]" />
          )}
          <span>{t.widgets.aiButtonLabel}</span>
        </button>
      </div>
    </>
  )
}
