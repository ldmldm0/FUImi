import { useCallback, useEffect, useState } from 'react'
import { TRANSLATIONS } from './data/translations'
import { SERVICES } from './data/services'
import { parseHashRoute, navigateToRoute, PLACEHOLDER_ROUTES } from './utils/router'
import Header from './components/Header'
import Hero from './components/Hero'
import ServicesSection from './components/ServicesSection'
import ServiceDetailModal from './components/ServiceDetailModal'
import CallCenterSection from './components/CallCenterSection'
import CallCenterModal from './components/CallCenterModal'
import ChatbotModal from './components/ChatbotModal'
import Phase2DetailModal from './components/Phase2DetailModal'
import ProspektaSection from './components/ProspektaSection'
import ClientsCarousel from './components/ClientsCarousel'
import TestimonialsSection from './components/TestimonialsSection'
import BlogSection from './components/BlogSection'
import BlogModal from './components/BlogModal'
import ContactSection from './components/ContactSection'
import ContactModal from './components/ContactModal'
import Footer from './components/Footer'
import FloatingWidgets from './components/FloatingWidgets'
import CallCenterPage from './pages/CallCenterPage'
import ChatbotPage from './pages/ChatbotPage'
import ChatMultiagentePage from './pages/ChatMultiagentePage'
import MensajeriaPage from './pages/MensajeriaPage'
import B2BPage from './pages/B2BPage'
import BlogPage from './pages/BlogPage'
import BlogArticlePage from './pages/BlogArticlePage'
import ComingSoonPage from './pages/ComingSoonPage'

const THEME_STORAGE_KEY = 'fiumi_theme_v1'

function getInitialTheme() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY)
    if (saved === 'dark') return 'dark'
    localStorage.setItem(THEME_STORAGE_KEY, 'light')
    return 'light'
  } catch {
    return 'light'
  }
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme)
  const [lang, setLang] = useState('es')

  const [route, setRoute] = useState(() =>
    parseHashRoute(typeof window !== 'undefined' ? window.location.hash : '')
  )

  const [selectedService, setSelectedService] = useState(null)
  const [selectedCallCenterItem, setSelectedCallCenterItem] = useState(null)
  const [selectedChatbotItem, setSelectedChatbotItem] = useState(null)
  const [selectedPhase2Item, setSelectedPhase2Item] = useState(null)
  const [selectedPost, setSelectedPost] = useState(null)

  const [contactModalOpen, setContactModalOpen] = useState(false)
  const [contactInitialService, setContactInitialService] = useState('')
  const [footerFormService, setFooterFormService] = useState('')
  const [callCenterFormService, setCallCenterFormService] = useState('')
  const [chatbotFormService, setChatbotFormService] = useState('')
  const [mensajeriaFormService, setMensajeriaFormService] = useState('')
  const [blogInitialTag, setBlogInitialTag] = useState('')

  const [chatOpen, setChatOpen] = useState(false)
  const [pendingPrompt, setPendingPrompt] = useState(null)

  const t = TRANSLATIONS[lang]

  // Sync route on browser hashchange (back/forward navigation)
  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute(window.location.hash)
      setRoute(parsed)

      if (parsed.sectionAnchor) {
        setTimeout(() => {
          const el = document.getElementById(parsed.sectionAnchor)
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }, 60)
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' })
      }
    }

    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
      // ignore storage errors
    }
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  function toggleTheme() {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  const handleNavigate = useCallback(
    (path, sectionAnchor = null) => {
      if (sectionAnchor) {
        if (route.path !== '/') {
          navigateToRoute('/')
          setTimeout(() => {
            const el = document.getElementById(sectionAnchor)
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
          }, 120)
        } else {
          const el = document.getElementById(sectionAnchor)
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
        return
      }

      navigateToRoute(path)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    [route.path]
  )

  function openContactModal(serviceName = '') {
    setContactInitialService(serviceName)
    setContactModalOpen(true)
  }

  function handleCallCenterRequestInfo(shortServiceName, fullServiceLabel) {
    setSelectedCallCenterItem(null)
    if (route.path === '/call-center') {
      setCallCenterFormService(shortServiceName)
      requestAnimationFrame(() => {
        const formEl = document.getElementById('callcenter-contact-form')
        if (formEl) formEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
        setTimeout(() => {
          const nameInput = document.getElementById('callcenter-lead-name')
          if (nameInput) nameInput.focus({ preventScroll: true })
        }, 420)
      })
    } else {
      setFooterFormService(fullServiceLabel)
      requestAnimationFrame(() => {
        const contactEl = document.getElementById('contacto')
        if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
        setTimeout(() => {
          const nameInput = document.getElementById('footer-lead-name')
          if (nameInput) nameInput.focus({ preventScroll: true })
        }, 420)
      })
    }
  }

  function handleChatbotRequestInfo(botName) {
    setSelectedChatbotItem(null)
    if (route.path === '/chatbot') {
      setChatbotFormService(botName)
      requestAnimationFrame(() => {
        const formEl = document.getElementById('chatbot-contact-form')
        if (formEl) formEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
        setTimeout(() => {
          const nameInput = document.getElementById('chatbot-lead-name')
          if (nameInput) nameInput.focus({ preventScroll: true })
        }, 420)
      })
    } else {
      openContactModal(botName)
    }
  }

  function handlePhase2RequestInfo(serviceLabel) {
    setSelectedPhase2Item(null)
    if (route.path === '/mensajeria') {
      setMensajeriaFormService(serviceLabel)
      requestAnimationFrame(() => {
        const formEl = document.getElementById('mensajeria-contact-form')
        if (formEl) formEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
        setTimeout(() => {
          const nameInput = document.getElementById('mensajeria-lead-name')
          if (nameInput) nameInput.focus({ preventScroll: true })
        }, 420)
      })
    } else if (route.path === '/chat-multiagente') {
      requestAnimationFrame(() => {
        const formEl = document.getElementById('chat-contact-form')
        if (formEl) formEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
        setTimeout(() => {
          const nameInput = document.getElementById('chat-lead-name')
          if (nameInput) nameInput.focus({ preventScroll: true })
        }, 420)
      })
    } else if (route.path === '/b2b') {
      requestAnimationFrame(() => {
        const formEl = document.getElementById('b2b-contact-form')
        if (formEl) formEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
        setTimeout(() => {
          const nameInput = document.getElementById('b2b-lead-name')
          if (nameInput) nameInput.focus({ preventScroll: true })
        }, 420)
      })
    } else {
      openContactModal(serviceLabel)
    }
  }

  function handleOpenServiceById(serviceId) {
    const found = SERVICES.find((s) => s.id === serviceId)
    if (found) {
      setSelectedService(found)
    }
  }

  function handleSelectBlogTag(tag) {
    setBlogInitialTag(tag)
    handleNavigate('/blog')
  }

  function triggerAskAi(payloadOrText, sectionName = 'General') {
    if (typeof payloadOrText === 'string') {
      setPendingPrompt({
        proactiveMessage: payloadOrText,
        section: sectionName,
        service: sectionName,
      })
    } else {
      setPendingPrompt(payloadOrText)
    }
    setChatOpen(true)
  }

  const isPlaceholderRoute = Boolean(PLACEHOLDER_ROUTES[route.path])

  return (
    <div className="min-h-screen bg-white text-slate-900 transition-colors dark:bg-[#0b110f] dark:text-slate-100">
      <Header
        lang={lang}
        setLang={setLang}
        theme={theme}
        toggleTheme={toggleTheme}
        t={t}
        currentRoute={route.path}
        onNavigate={handleNavigate}
        onOpenContact={openContactModal}
      />

      <main>
        {route.path === '/' && (
          <>
            <Hero
              t={t}
              lang={lang}
              onOpenContact={openContactModal}
              onAskAi={triggerAskAi}
            />

            <ServicesSection
              lang={lang}
              t={t}
              onSelectService={setSelectedService}
              onAskAi={triggerAskAi}
            />

            <CallCenterSection
              lang={lang}
              t={t}
              onSelectCallCenterService={setSelectedCallCenterItem}
              onNavigate={handleNavigate}
            />

            <ProspektaSection
              lang={lang}
              t={t}
              onOpenContact={openContactModal}
              onAskAi={triggerAskAi}
              onNavigate={handleNavigate}
            />

            <ClientsCarousel t={t} />

            <TestimonialsSection lang={lang} t={t} />

            <BlogSection
              lang={lang}
              t={t}
              onSelectPost={setSelectedPost}
              onNavigate={handleNavigate}
            />

            <ContactSection
              lang={lang}
              t={t}
              initialService={footerFormService}
            />
          </>
        )}

        {route.path === '/call-center' && (
          <CallCenterPage
            lang={lang}
            t={t}
            onNavigate={handleNavigate}
            onSelectCallCenterService={setSelectedCallCenterItem}
            onAskAi={triggerAskAi}
            preselectedService={callCenterFormService}
          />
        )}

        {route.path === '/chatbot' && (
          <ChatbotPage
            lang={lang}
            t={t}
            onNavigate={handleNavigate}
            onSelectChatbotType={setSelectedChatbotItem}
            onAskAi={triggerAskAi}
            preselectedBot={chatbotFormService}
          />
        )}

        {route.path === '/chat-multiagente' && (
          <ChatMultiagentePage
            lang={lang}
            t={t}
            onNavigate={handleNavigate}
            onSelectPhase2Item={setSelectedPhase2Item}
            onAskAi={triggerAskAi}
          />
        )}

        {route.path === '/mensajeria' && (
          <MensajeriaPage
            lang={lang}
            t={t}
            onNavigate={handleNavigate}
            onSelectPhase2Item={setSelectedPhase2Item}
            onAskAi={triggerAskAi}
            preselectedChannel={mensajeriaFormService}
          />
        )}

        {route.path === '/b2b' && (
          <B2BPage
            lang={lang}
            t={t}
            onNavigate={handleNavigate}
            onSelectPhase2Item={setSelectedPhase2Item}
            onAskAi={triggerAskAi}
          />
        )}

        {route.path === '/blog' && (
          <BlogPage
            lang={lang}
            t={t}
            onNavigate={handleNavigate}
            initialTag={blogInitialTag}
            onClearExternalFilters={() => setBlogInitialTag('')}
          />
        )}

        {route.path === '/blog-article' && (
          <BlogArticlePage
            slug={route.blogSlug}
            lang={lang}
            t={t}
            onNavigate={handleNavigate}
            onSelectTagFilter={handleSelectBlogTag}
            onAskAi={triggerAskAi}
            onOpenContact={openContactModal}
          />
        )}

        {isPlaceholderRoute && (
          <ComingSoonPage
            routePath={route.path}
            lang={lang}
            t={t}
            onNavigate={handleNavigate}
            onOpenContact={openContactModal}
            onAskAi={triggerAskAi}
          />
        )}
      </main>

      <Footer
        t={t}
        onOpenContact={openContactModal}
        onOpenServiceModal={handleOpenServiceById}
        onNavigate={handleNavigate}
      />

      {/* Global Modals (Modal -> Ver más detallado -> Subpágina interna) */}
      <ServiceDetailModal
        service={selectedService}
        lang={lang}
        t={t}
        onClose={() => setSelectedService(null)}
        onOpenContact={openContactModal}
        onAskAi={triggerAskAi}
        onNavigate={handleNavigate}
      />

      <CallCenterModal
        item={selectedCallCenterItem}
        lang={lang}
        t={t}
        onClose={() => setSelectedCallCenterItem(null)}
        onRequestInfo={handleCallCenterRequestInfo}
        onAskAi={triggerAskAi}
        showFullPageLink={route.path !== '/call-center'}
        onNavigate={handleNavigate}
      />

      <ChatbotModal
        item={selectedChatbotItem}
        lang={lang}
        t={t}
        onClose={() => setSelectedChatbotItem(null)}
        onRequestInfo={handleChatbotRequestInfo}
        onAskAi={triggerAskAi}
        showFullPageLink={route.path !== '/chatbot'}
        onNavigateDetail={handleNavigate}
      />

      <Phase2DetailModal
        item={selectedPhase2Item}
        lang={lang}
        t={t}
        currentRoute={route.path}
        onClose={() => setSelectedPhase2Item(null)}
        onRequestInfo={handlePhase2RequestInfo}
        onAskAi={triggerAskAi}
        onNavigate={handleNavigate}
      />

      <BlogModal
        post={selectedPost}
        lang={lang}
        t={t}
        onClose={() => setSelectedPost(null)}
        onAskAi={triggerAskAi}
        onOpenContact={openContactModal}
        onNavigate={handleNavigate}
      />

      <ContactModal
        isOpen={contactModalOpen}
        initialService={contactInitialService}
        lang={lang}
        t={t}
        onClose={() => setContactModalOpen(false)}
      />

      {/* Persistent Global Floating Widgets: WhatsApp (left) + Proactive AI Assistant (right) */}
      <FloatingWidgets
        lang={lang}
        t={t}
        currentRoute={route.path}
        chatOpen={chatOpen}
        setChatOpen={setChatOpen}
        pendingPrompt={pendingPrompt}
        clearPendingPrompt={() => setPendingPrompt(null)}
      />
    </div>
  )
}
