import { useEffect, useRef, useState } from 'react'
import { Bot, X, Send, Sparkles, Loader2 } from 'lucide-react'
import { CONTACT_INFO } from '../data/translations'
import { sendChatWebhook } from '../utils/webhook'

export default function FloatingWidgets({
  lang,
  t,
  chatOpen,
  setChatOpen,
  pendingPrompt,
  clearPendingPrompt,
}) {
  const [messages, setMessages] = useState([
    { id: 'welcome', role: 'assistant', isWelcome: true },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [activeSection, setActiveSection] = useState('General')
  const scrollRef = useRef(null)

  // Auto-scroll to latest message
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, loading, chatOpen])

  // Handle external "Consultar con IA" triggers from anywhere on the site
  useEffect(() => {
    if (pendingPrompt && pendingPrompt.text) {
      const { text, section } = pendingPrompt
      clearPendingPrompt()
      setChatOpen(true)
      setActiveSection(section || 'General')
      dispatchUserMessage(text, section || 'General')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingPrompt])

  async function dispatchUserMessage(text, sectionOverride) {
    const trimmed = text.trim()
    if (!trimmed || loading) return

    const seccion = sectionOverride || activeSection || 'General'
    const userMsg = {
      id: `u_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      role: 'user',
      text: trimmed,
    }

    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setLoading(true)

    try {
      const data = await sendChatWebhook({
        mensaje: trimmed,
        seccion,
        idioma: lang,
      })

      const replyText =
        data && typeof data.respuesta === 'string' && data.respuesta.trim()
          ? data.respuesta.trim()
          : t.widgets.aiFallbackReply

      setMessages((prev) => [
        ...prev,
        {
          id: `a_${Date.now()}`,
          role: 'assistant',
          text: replyText,
        },
      ])
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `e_${Date.now()}`,
          role: 'assistant',
          isError: true,
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    dispatchUserMessage(input)
  }

  return (
    <>
      {/* Left-side Direct WhatsApp Floating Button */}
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

      {/* Right-side Compact Fiumi Connect AI Assistant Widget */}
      <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end sm:right-5 sm:bottom-5">
        {chatOpen && (
          <section
            id="fiumi-ai-widget"
            aria-label={t.widgets.aiHeaderTitle}
            className="fiumi-chat-panel mb-3 flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700/90 dark:bg-[#101a16]"
          >
            {/* Compact Header */}
            <div className="flex shrink-0 items-center justify-between gap-2 bg-[#1e3a2f] px-4 py-3 text-white dark:bg-[#0b1310] dark:border-b dark:border-slate-800">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#7cb342]/20 text-[#99c047]">
                  <Bot className="h-4.5 w-4.5" />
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

              {/* Quick suggestion chips on fresh conversation */}
              {messages.length === 1 && !loading && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {t.widgets.aiQuickPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => dispatchUserMessage(prompt, 'Quick Prompt')}
                      className="cursor-pointer rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-left text-[11.5px] font-medium text-slate-700 transition-colors hover:border-[#7cb342] hover:text-[#1e3a2f] dark:border-slate-700 dark:bg-[#15221d] dark:text-slate-200 dark:hover:border-[#99c047] dark:hover:text-[#99c047]"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}

              {loading && (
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
                id="ai-chat-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.widgets.aiPlaceholder}
                disabled={loading}
                className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#1e3a2f] focus:bg-white focus:outline-none sm:text-[13px] dark:border-slate-700 dark:bg-[#0b120f] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#99c047]"
              />
              <button
                id="ai-chat-send-btn"
                type="submit"
                disabled={loading || !input.trim()}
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
          onClick={() => setChatOpen((v) => !v)}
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
