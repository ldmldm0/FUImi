import { useCallback, useEffect, useState } from 'react'
import { TRANSLATIONS } from './data/translations'
import { SERVICES } from './data/services'
import { parseHashRoute, navigateToRoute } from './utils/router'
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
import LlamadasIAPage from './pages/LlamadasIAPage'
import CRMPage from './pages/CRMPage'
import AppsWebPage from './pages/AppsWebPage'
import BlogPage from './pages/BlogPage'
import BlogArticlePage from './pages/BlogArticlePage'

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
  const [selectedDetailItem, setSelectedDetailItem] = useState(null)
  const [selectedPost, setSelectedPost] = useState(null)

  const [contactModalOpen, setContactModalOpen] = useState(false)
  const [contactInitialService, setContactInitialService] = useState('')
  const [footerFormService, setFooterFormService] = useState('')
  const [callCenterFormService, setCallCenterFormService] = useState('')
  const [chatbotFormService, setChatbotFormService] = useState('')
  const [mensajeriaFormService, setMensajeriaFormService] = useState('')
  const [llamadasFormService, setLlamadasFormService] = useState('')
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

  function scrollToPageForm(sectionId, inputId) {
    requestAnimationFrame(() => {
      const formEl = document.getElementById(sectionId)
      if (formEl) formEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setTimeout(() => {
        const nameInput = document.getElementById(inputId)
        if (nameInput) nameInput.focus({ preventScroll: true })
      }, 420)
    })
  }

  function handleCallCenterRequestInfo(shortServiceName, fullServiceLabel) {
    setSelectedCallCenterItem(null)
    if (route.path === '/call-center') {
      setCallCenterFormService(shortServiceName)
      scrollToPageForm('callcenter-contact-form', 'callcenter-lead-name')
    } else {
      setFooterFormService(fullServiceLabel)
      scrollToPageForm('contacto', 'footer-lead-name')
    }
  }

  function handleChatbotRequestInfo(botName) {
    setSelectedChatbotItem(null)
    if (route.path === '/chatbot') {
      setChatbotFormService(botName)
      scrollToPageForm('chatbot-contact-form', 'chatbot-lead-name')
    } else {
      openContactModal(botName)
    }
  }

  function handleDetailModalRequestInfo(serviceLabel) {
    setSelectedDetailItem(null)
    if (route.path === '/mensajeria') {
      setMensajeriaFormService(serviceLabel)
      scrollToPageForm('mensajeria-contact-form', 'mensajeria-lead-name')
    } else if (route.path === '/chat-multiagente') {
      scrollToPageForm('chat-contact-form', 'chat-lead-name')
    } else if (route.path === '/b2b') {
      scrollToPageForm('b2b-contact-form', 'b2b-lead-name')
    } else if (route.path === '/llamadas-ia') {
      setLlamadasFormService(serviceLabel)
      scrollToPageForm('llamadas-contact-form', 'llamadas-lead-name')
    } else if (route.path === '/crm') {
      scrollToPageForm('crm-contact-form', 'crm-lead-name')
    } else if (route.path === '/apps-web') {
      scrollToPageForm('appsweb-contact-form', 'appsweb-lead-name')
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
        openWidget: true,
      })
      setChatOpen(true)
    } else {
      setPendingPrompt(payloadOrText)
      if (payloadOrText.openWidget !== false) {
        setChatOpen(true)
      }
    }
  }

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

        {route.path === '/chat-multiagente' && (
          <ChatMultiagentePage
            lang={lang}
            t={t}
            onNavigate={handleNavigate}
            onSelectPhase2Item={setSelectedDetailItem}
            onAskAi={triggerAskAi}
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

        {route.path === '/llamadas-ia' && (
          <LlamadasIAPage
            lang={lang}
            t={t}
            onNavigate={handleNavigate}
            onSelectDetailItem={setSelectedDetailItem}
            onAskAi={triggerAskAi}
            preselectedCase={llamadasFormService}
          />
        )}

        {route.path === '/mensajeria' && (
          <MensajeriaPage
            lang={lang}
            t={t}
            onNavigate={handleNavigate}
            onSelectPhase2Item={setSelectedDetailItem}
            onAskAi={triggerAskAi}
            preselectedChannel={mensajeriaFormService}
          />
        )}

        {route.path === '/b2b' && (
          <B2BPage
            lang={lang}
            t={t}
            onNavigate={handleNavigate}
            onSelectPhase2Item={setSelectedDetailItem}
            onAskAi={triggerAskAi}
          />
        )}

        {route.path === '/crm' && (
          <CRMPage
            lang={lang}
            t={t}
            onNavigate={handleNavigate}
            onSelectDetailItem={setSelectedDetailItem}
            onAskAi={triggerAskAi}
          />
        )}

        {route.path === '/apps-web' && (
          <AppsWebPage
            lang={lang}
            t={t}
            onNavigate={handleNavigate}
            onSelectDetailItem={setSelectedDetailItem}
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
        item={selectedDetailItem}
        lang={lang}
        t={t}
        currentRoute={route.path}
        onClose={() => setSelectedDetailItem(null)}
        onRequestInfo={handleDetailModalRequestInfo}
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
