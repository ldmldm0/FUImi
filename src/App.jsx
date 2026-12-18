import { useEffect, useState } from 'react'
import { TRANSLATIONS } from './data/translations'
import { SERVICES } from './data/services'
import Header from './components/Header'
import Hero from './components/Hero'
import ServicesSection from './components/ServicesSection'
import ServiceDetailModal from './components/ServiceDetailModal'
import CallCenterSection from './components/CallCenterSection'
import CallCenterModal from './components/CallCenterModal'
import ProspektaSection from './components/ProspektaSection'
import ClientsCarousel from './components/ClientsCarousel'
import TestimonialsSection from './components/TestimonialsSection'
import BlogSection from './components/BlogSection'
import BlogModal from './components/BlogModal'
import ContactSection from './components/ContactSection'
import ContactModal from './components/ContactModal'
import Footer from './components/Footer'
import FloatingWidgets from './components/FloatingWidgets'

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

  const [selectedService, setSelectedService] = useState(null)
  const [selectedCallCenterItem, setSelectedCallCenterItem] = useState(null)
  const [selectedPost, setSelectedPost] = useState(null)
  const [contactModalOpen, setContactModalOpen] = useState(false)
  const [contactInitialService, setContactInitialService] = useState('')
  const [footerFormService, setFooterFormService] = useState('')

  const [chatOpen, setChatOpen] = useState(false)
  const [pendingPrompt, setPendingPrompt] = useState(null)

  const t = TRANSLATIONS[lang]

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

  function openContactModal(serviceName = '') {
    setContactInitialService(serviceName)
    setContactModalOpen(true)
  }

  function handleCallCenterRequestInfo(serviceLabel) {
    setSelectedCallCenterItem(null)
    setFooterFormService(serviceLabel)
    requestAnimationFrame(() => {
      const contactEl = document.getElementById('contacto')
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
      setTimeout(() => {
        const nameInput = document.getElementById('footer-lead-name')
        if (nameInput) nameInput.focus({ preventScroll: true })
      }, 450)
    })
  }

  function handleOpenServiceById(serviceId) {
    const found = SERVICES.find((s) => s.id === serviceId)
    if (found) {
      setSelectedService(found)
    }
  }

  function triggerAskAi(promptText, sectionName = 'General') {
    setPendingPrompt({ text: promptText, section: sectionName })
    setChatOpen(true)
  }

  return (
    <div className="min-h-screen bg-white text-slate-900 transition-colors dark:bg-[#0b110f] dark:text-slate-100">
      <Header
        lang={lang}
        setLang={setLang}
        theme={theme}
        toggleTheme={toggleTheme}
        t={t}
        onOpenContact={openContactModal}
      />

      <main>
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
        />

        <ProspektaSection
          lang={lang}
          t={t}
          onOpenContact={openContactModal}
          onAskAi={triggerAskAi}
        />

        <ClientsCarousel t={t} />

        <TestimonialsSection lang={lang} t={t} />

        <BlogSection lang={lang} t={t} onSelectPost={setSelectedPost} />

        <ContactSection
          lang={lang}
          t={t}
          initialService={footerFormService}
        />
      </main>

      <Footer
        t={t}
        onOpenContact={openContactModal}
        onOpenServiceModal={handleOpenServiceById}
      />

      {/* Modals */}
      <ServiceDetailModal
        service={selectedService}
        lang={lang}
        t={t}
        onClose={() => setSelectedService(null)}
        onOpenContact={openContactModal}
        onAskAi={triggerAskAi}
      />

      <CallCenterModal
        item={selectedCallCenterItem}
        lang={lang}
        t={t}
        onClose={() => setSelectedCallCenterItem(null)}
        onRequestInfo={handleCallCenterRequestInfo}
        onAskAi={triggerAskAi}
      />

      <BlogModal
        post={selectedPost}
        lang={lang}
        t={t}
        onClose={() => setSelectedPost(null)}
        onAskAi={triggerAskAi}
        onOpenContact={openContactModal}
      />

      <ContactModal
        isOpen={contactModalOpen}
        initialService={contactInitialService}
        lang={lang}
        t={t}
        onClose={() => setContactModalOpen(false)}
      />

      {/* Floating WhatsApp (left) + Compact AI Assistant (right) */}
      <FloatingWidgets
        lang={lang}
        t={t}
        chatOpen={chatOpen}
        setChatOpen={setChatOpen}
        pendingPrompt={pendingPrompt}
        clearPendingPrompt={() => setPendingPrompt(null)}
      />
    </div>
  )
}
