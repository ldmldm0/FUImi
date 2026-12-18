import { useState } from 'react'
import {
  ChevronRight,
  ListTree,
  ClipboardList,
  ShoppingBag,
  Wallet,
  Stethoscope,
  Sparkles,
  ArrowUpRight,
  ArrowRight,
  Plug,
  Bot,
  MessagesSquare,
} from 'lucide-react'
import { CHATBOT_TYPES } from '../data/chatbotTypes'
import LeadForm from '../components/LeadForm'

const ICON_MAP = {
  'list-tree': ListTree,
  'clipboard-list': ClipboardList,
  'shopping-bag': ShoppingBag,
  wallet: Wallet,
  stethoscope: Stethoscope,
}

export default function ChatbotPage({
  lang,
  t,
  onNavigate,
  onSelectChatbotType,
  onAskAi,
  preselectedBot = '',
}) {
  const [selectedBotForForm, setSelectedBotForForm] = useState(preselectedBot)
  const effectiveBot = preselectedBot || selectedBotForForm
  const botOptions = CHATBOT_TYPES.map((b) => b.title[lang])

  function scrollToChatbotForm(botName) {
    if (botName) setSelectedBotForForm(botName)
    const el = document.getElementById('chatbot-contact-form')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="bg-white dark:bg-[#0b110f]">
      {/* Hero Banner */}
      <section
        data-proactive-section="Chatbot Hero"
        className="border-b border-slate-200/80 bg-gradient-to-b from-[#f8fafc] via-white to-white py-12 sm:py-16 dark:border-slate-800/80 dark:from-[#0f1915] dark:via-[#0b110f] dark:to-[#0b110f]"
      >
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400"
          >
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="cursor-pointer transition-colors hover:text-[#1e3a2f] dark:hover:text-[#99c047]"
            >
              {t.nav.home}
            </button>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-slate-900 dark:text-white">
              {t.nav.chatbot}
            </span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#558b2f] dark:text-[#99c047]">
                {lang === 'es'
                  ? 'Automatización Conversacional 7×24 · IA & APIs'
                  : '24/7 Conversational Automation · AI & APIs'}
              </p>
              <h1 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-slate-900 sm:text-4xl lg:text-[2.6rem] dark:text-white">
                {lang === 'es'
                  ? 'Chatbots inteligentes para automatizar la atención desde el primer segundo.'
                  : 'Intelligent chatbots to automate customer engagement from the first second.'}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {lang === 'es'
                  ? 'Nuestro chatbot automatiza la interacción inicial con clientes desde diferentes canales: responde preguntas frecuentes, explica productos, direcciona a tu página web y transfiere a asesores en vivo cuando cuentas con nuestra plataforma Chat Multiagente.'
                  : 'Our chatbot automates first-touch engagement across channels—answering FAQs, presenting products, directing visitors to your website, and transferring seamlessly to live advisors via Multi-Agent Chat.'}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollToChatbotForm('')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#1e3a2f] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#2d351f] dark:bg-[#7cb342] dark:text-[#0b110f] dark:hover:bg-[#99c047]"
                >
                  <span>
                    {lang === 'es' ? 'Cotizar mi Chatbot' : 'Quote my Chatbot'}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onAskAi({
                      service: 'Chatbots & Agentes de IA 24/7',
                      section: 'Subpágina Chatbot',
                      proactiveMessage:
                        lang === 'es'
                          ? 'Estás viendo nuestros 5 tipos de Chatbots (Menú, Encuestas, Pedidos, Cobranzas y Citas Médicas). ¿Cuál de estos flujos te gustaría automatizar primero en tu empresa?'
                          : 'You are reviewing our 5 Chatbot types (Menu, Surveys, Order Taking, Collections, and Medical Scheduling). Which workflow would you like to automate first?',
                    })
                  }
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-[#1e3a2f] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-[#99c047]"
                >
                  <Sparkles className="h-4 w-4 text-[#7cb342]" />
                  <span>{t.services.askAi}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#1e3a2f] p-6 text-white shadow-xl dark:border-slate-800 dark:bg-[#121f1a]">
                <div className="flex items-center justify-center rounded-xl bg-white/95 p-4">
                  <img
                    src="./images/media/chatbot-hero.png"
                    alt="Chatbot Fiumi Connect"
                    className="max-h-48 w-auto object-contain"
                  />
                </div>
                <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-lg border border-white/10 bg-white/5 p-3">
                    <div className="flex items-center gap-1.5 font-semibold text-[#99c047]">
                      <Bot className="h-4 w-4" />
                      <span>7×24 Automático</span>
                    </div>
                    <p className="mt-1 text-slate-200/85">
                      {lang === 'es'
                        ? 'Menú inmediato o conectado vía API a tu software.'
                        : 'Instant menu or API-connected to your backend.'}
                    </p>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-white/5 p-3">
                    <div className="flex items-center gap-1.5 font-semibold text-[#99c047]">
                      <MessagesSquare className="h-4 w-4" />
                      <span>Chat Multiagente</span>
                    </div>
                    <p className="mt-1 text-slate-200/85">
                      {lang === 'es'
                        ? 'Transferencia con historial a asesores en vivo.'
                        : 'Context-rich handoff to live human advisors.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The 5 Types of Chatbots */}
      <section
        data-proactive-section="Tipos de Chatbots"
        className="border-b border-slate-200/80 bg-[#f8fafc] py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0e1613]"
      >
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#558b2f] dark:text-[#99c047]">
              {lang === 'es' ? 'Arquitectura Modular' : 'Modular Architecture'}
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {lang === 'es' ? '5 Tipos de Chatbots' : '5 Types of Chatbots'}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              {lang === 'es'
                ? 'Elige desde un menú automatizado sin integración hasta robots conectados vía API a tus sistemas de pedidos, cobranzas o agenda médica.'
                : 'Choose from zero-integration automated menus to API-connected conversational robots for orders, collections, or clinical scheduling.'}
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-6">
            {CHATBOT_TYPES.map((bot, idx) => {
              const Icon = ICON_MAP[bot.icon] || ListTree
              const spanClass = idx < 3 ? 'md:col-span-2' : 'md:col-span-3'

              return (
                <article
                  key={bot.id}
                  className={`group flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#7cb342]/75 hover:shadow-md dark:border-slate-800 dark:bg-[#131e1a] dark:hover:border-[#99c047]/65 ${spanClass}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#1e3a2f]/8 text-[#1e3a2f] dark:bg-[#7cb342]/15 dark:text-[#99c047]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-600 dark:border-slate-700 dark:bg-[#0d1613] dark:text-slate-300">
                        <Plug className="h-3 w-3 text-[#7cb342]" />
                        {bot.integrationType[lang]}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                      {bot.title[lang]}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {bot.shortDesc[lang]}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {bot.useCases[lang].map((uc) => (
                        <span
                          key={uc}
                          className="rounded-md bg-[#1e3a2f]/6 px-2 py-0.5 text-[11px] font-medium text-[#1e3a2f] dark:bg-[#7cb342]/12 dark:text-[#99c047]"
                        >
                          {uc}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-4 dark:border-slate-800/80">
                    <button
                      id={`chatbot-detail-${bot.id}`}
                      type="button"
                      onClick={() => onSelectChatbotType(bot)}
                      className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-[#1e3a2f] hover:bg-white dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100 dark:hover:border-[#99c047]"
                    >
                      <span>{t.services.viewMore}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>

                    <button
                      id={`chatbot-ai-${bot.id}`}
                      type="button"
                      onClick={() =>
                        onAskAi({
                          service: bot.title[lang],
                          section: 'Tipos de Chatbots',
                          proactiveMessage:
                            lang === 'es'
                              ? `Veo que te interesa el ${bot.title.es} (${bot.integrationType.es}). ¿Te gustaría saber cómo lo conectamos a tus canales y conocer una propuesta estimada?`
                              : `I see you are interested in our ${bot.title.en} (${bot.integrationType.en}). Would you like to see how we connect it to your channels and review an estimate?`,
                        })
                      }
                      className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#1e3a2f] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2d351f] dark:bg-[#7cb342] dark:text-[#0b110f] dark:hover:bg-[#99c047]"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>{t.services.askAi}</span>
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Chatbot Consultation Form */}
      <section
        id="chatbot-contact-form"
        data-proactive-section="Formulario Chatbot"
        className="scroll-mt-20 border-b border-slate-200/80 bg-white py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0b110f]"
      >
        <div className="mx-auto max-w-4xl px-4 lg:px-6">
          <div className="rounded-2xl border border-slate-200 bg-[#f8fafc] p-6 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-[#121c18]">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#558b2f] dark:text-[#99c047]">
                {lang === 'es' ? 'Consúltanos ahora' : 'Consult us now'}
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                {lang === 'es'
                  ? 'Implementa tu Chatbot 24/7 con Fiumi Connect'
                  : 'Deploy your 24/7 Chatbot with Fiumi Connect'}
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                {lang === 'es'
                  ? 'Selecciona el tipo de chatbot que deseas implementar y te contactaremos con una demo adaptada a tu flujo.'
                  : 'Select the chatbot model you need and we will reach out with a tailored demo.'}
              </p>
            </div>
            <div className="mt-6">
              <LeadForm
                lang={lang}
                t={t}
                initialService={effectiveBot}
                customServiceOptions={botOptions}
                serviceFieldLabel={lang === 'es' ? 'Tipo de Chatbot' : 'Chatbot Type'}
                seccion="Chatbot"
                idPrefix="chatbot-lead"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
