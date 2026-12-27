"use client";

import React, { useState } from "react";
import { useApp } from "@crm/context/AppContext";
import { INDUSTRY_OPTIONS } from "@crm/data/industryData";
import { IndustryKey } from "@crm/types/schema";
import {
  ArrowLeft,
  Bell,
  Bot,
  Building2,
  CalendarDays,
  FileText,
  HelpCircle,
  Home,
  Layers,
  Menu,
  MessageSquare,
  Mic,
  PhoneCall,
  Scale,
  Scissors,
  Send,
  Settings,
  Sparkles,
  Stethoscope,
  Users,
  UtensilsCrossed,
  X,
} from "lucide-react";
import CallDetailDrawer from "./CallDetailDrawer";
import SystemAlertBanner from "./SystemAlertBanner";

export type OperationalBoardTab =
  | "reservas_clinica"
  | "mesas"
  | "abogados_consultas"
  | "propiedades_visitas"
  | "barberos_turnos";

export type NavTab =
  | "inicio"
  | OperationalBoardTab
  | "horarios"
  | "conversaciones"
  | "plantillas"
  | "llamadas"
  | "agente_conversacional"
  | "agente_llamadas"
  | "equipo"
  | "configuracion";

// Modular registry mapping each IndustryKey to its operational board tab
export const INDUSTRY_BOARD_META: Record<
  IndustryKey,
  {
    tabId: OperationalBoardTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  clinica: {
    tabId: "reservas_clinica",
    label: "Reservas de Clínica",
    icon: Stethoscope,
  },
  restaurante: {
    tabId: "mesas",
    label: "Mesas y Reservas",
    icon: UtensilsCrossed,
  },
  abogados: {
    tabId: "abogados_consultas",
    label: "Abogados y Consultas",
    icon: Scale,
  },
  inmobiliaria: {
    tabId: "propiedades_visitas",
    label: "Propiedades y Visitas",
    icon: Building2,
  },
  barberia: {
    tabId: "barberos_turnos",
    label: "Barberos y Turnos",
    icon: Scissors,
  },
};

export const OPERATIONAL_BOARD_TABS: OperationalBoardTab[] = [
  "reservas_clinica",
  "mesas",
  "abogados_consultas",
  "propiedades_visitas",
  "barberos_turnos",
];

export const MODULE_AI_EXPLANATIONS: Record<
  NavTab,
  {
    titleEs: string;
    titleEn: string;
    es: (businessName: string) => string;
    en: (businessName: string) => string;
  }
> = {
  inicio: {
    titleEs: "Inicio y Métricas",
    titleEn: "Home & Metrics",
    es: (b) =>
      `Estás en el panel de Inicio de ${b}. Aquí ves el resumen en tiempo real de conversaciones de WhatsApp, minutos de llamadas atendidas por IA, conversiones del mes y la bitácora de actividad. Puedes simular eventos en vivo y todo se personaliza según tus indicadores.`,
    en: (b) =>
      `You are in the Home dashboard for ${b}. Here you view real-time WhatsApp conversations, AI voice call minutes, monthly conversions, and the live activity log—all customizable to your KPIs.`,
  },
  reservas_clinica: {
    titleEs: "Reservas de Clínica",
    titleEn: "Clinic Rooms & Appointments",
    es: (b) =>
      `Estás en el tablero de Reservas de Clínica de ${b}. Aquí organizas consultorios y boxes por especialidad médica, confirmas citas agendadas por IA o recepción y cambias el estado de cada sala en un clic.`,
    en: (b) =>
      `You are in the Clinic Bookings board for ${b}. Organize rooms by medical specialty, confirm AI or manual appointments, and update room status with one click.`,
  },
  mesas: {
    titleEs: "Mesas y Reservas",
    titleEn: "Tables & Reservations",
    es: (b) =>
      `Estás en el tablero de Mesas y Reservas de ${b}. Aquí gestionas zonas (Salón, Terraza, VIP), capacidad de comensales, mesas de respaldo Walk-in y reservas confirmadas automáticamente por tu asistente.`,
    en: (b) =>
      `You are in the Tables & Reservations board for ${b}. Manage dining zones, seating capacity, walk-in backup tables, and automated reservations.`,
  },
  abogados_consultas: {
    titleEs: "Abogados y Consultas",
    titleEn: "Lawyers & Consultations",
    es: (b) =>
      `Estás en el tablero de Abogados y Consultas de ${b}. Aquí filtras casos por especialidad legal (Laboral, Familiar, Penal, Civil, Mercantil) y organizas la agenda presencial o por videollamada de cada abogado titular.`,
    en: (b) =>
      `You are in the Lawyers & Consultations board for ${b}. Filter legal cases by practice area and manage in-person or video consultation calendars for each attorney.`,
  },
  propiedades_visitas: {
    titleEs: "Propiedades y Visitas",
    titleEn: "Properties & Visits",
    es: (b) =>
      `Estás en el tablero de Propiedades y Visitas de ${b}. Aquí controlas edificios y unidades disponibles, número de interesados, visitas agendadas hoy y asignación de asesores comerciales.`,
    en: (b) =>
      `You are in the Properties & Visits board for ${b}. Track available units, interested buyers, scheduled property tours, and assigned real-estate advisors.`,
  },
  barberos_turnos: {
    titleEs: "Barberos y Turnos",
    titleEn: "Barbers & Shifts",
    es: (b) =>
      `Estás en el tablero de Barberos y Turnos de ${b}. Aquí controlas la disponibilidad en vivo de cada silla, los turnos agendados por profesional y los servicios solicitados por tus clientes.`,
    en: (b) =>
      `You are in the Barbers & Shifts board for ${b}. Monitor live chair availability, booked appointments per specialist, and requested services.`,
  },
  horarios: {
    titleEs: "Horarios y Disponibilidad",
    titleEn: "Schedules & Availability",
    es: (b) =>
      `Estás en el módulo de Horarios de ${b}. Aquí defines días y franjas de atención semanal y bloqueas o habilitas fechas puntuales en el calendario visual para que tu asistente solo agende en espacios disponibles.`,
    en: (b) =>
      `You are in the Schedules module for ${b}. Configure weekly operating hours and block or open specific calendar dates so your AI only books valid time slots.`,
  },
  conversaciones: {
    titleEs: "Conversaciones y Etiquetas",
    titleEn: "Conversations & Tags",
    es: (b) =>
      `Estás en la bandeja de Conversaciones de ${b}. Aquí centralizas WhatsApp, Instagram, Facebook, chat web y correo en un solo lugar, revisas etiquetas y etapas del cliente, agregas notas internas y activas o pausas la IA por chat para intervenir manualmente cuando quieras.`,
    en: (b) =>
      `You are in the Conversations inbox for ${b}. Unify WhatsApp, Instagram, Facebook, web chat, and email in one screen, view customer tags and stages, add internal notes, and toggle AI per chat for instant human handoff.`,
  },
  plantillas: {
    titleEs: "Plantillas de WhatsApp",
    titleEn: "WhatsApp Templates",
    es: (b) =>
      `Estás en el gestor de Plantillas de WhatsApp de ${b}. Aquí creas y organizas mensajes aprobados para recordatorios, seguimientos y campañas con variables dinámicas y botones interactivos, monitoreando si están Aprobadas, Pendientes o Rechazadas.`,
    en: (b) =>
      `You are in the WhatsApp Templates manager for ${b}. Create reusable reminder, follow-up, and campaign templates with variables and quick-reply buttons while tracking approval status.`,
  },
  llamadas: {
    titleEs: "Llamadas IA y Auditoría",
    titleEn: "AI Calls & Auditing",
    es: (b) =>
      `Estás en el módulo de Llamadas IA de ${b}. Aquí ves el historial de llamadas atendidas por voz inteligente, su duración, resultado, sentimiento detectado y puedes abrir la grabación y transcripción completa de cada llamada.`,
    en: (b) =>
      `You are in the AI Calls module for ${b}. Inspect call history, duration, outcome, detected sentiment, and open the full recording and transcript drawer for any call.`,
  },
  agente_conversacional: {
    titleEs: "Agente IA Conversacional y FAQs",
    titleEn: "Conversational AI Agent & FAQs",
    es: (b) =>
      `Estás en la configuración del Agente IA Conversacional de ${b}. Aquí defines el nombre, tono, canales activos, reglas de derivación a humanos y las preguntas frecuentes (FAQs) con fotos o PDFs que el asistente usa para responder 24/7.`,
    en: (b) =>
      `You are in the Conversational AI Agent settings for ${b}. Configure the assistant's name, tone, active channels, human handoff rules, and FAQs with attached photos or PDFs for 24/7 replies.`,
  },
  agente_llamadas: {
    titleEs: "Agente IA de Llamadas",
    titleEn: "AI Voice Agent",
    es: (b) =>
      `Estás en la configuración del Agente IA de Llamadas de ${b}. Aquí eliges el estilo de voz, el saludo telefónico, el número de transferencia a recepción, grabación de llamadas y las preguntas frecuentes específicas para atención telefónica.`,
    en: (b) =>
      `You are in the AI Voice Agent settings for ${b}. Choose voice style, phone greeting script, live transfer number, call recording, and voice-specific FAQs.`,
  },
  equipo: {
    titleEs: "Equipo, Especialistas y Usuarios",
    titleEn: "Team, Specialists & Users",
    es: (b) =>
      `Estás en el módulo de Equipo y Usuarios de ${b}. Aquí gestionas administradores, operadores y especialistas sincronizados con la agenda, asignando exactamente a qué canales y módulos accede cada persona.`,
    en: (b) =>
      `You are in the Team & Users module for ${b}. Manage admins, operators, and specialists synced to your booking board, controlling channel access and permissions.`,
  },
  configuracion: {
    titleEs: "Configuración del Negocio",
    titleEn: "Business Settings",
    es: (b) =>
      `Estás en la Configuración del Negocio de ${b}. Aquí actualizas el nombre comercial, dirección, correo de notificaciones y biblioteca de fotos o catálogos PDF. Por seguridad, el número oficial de WhatsApp y los teléfonos vinculados se muestran en modo de solo lectura.`,
    en: (b) =>
      `You are in Business Settings for ${b}. Update your business profile, address, notification email, and media library. Verified WhatsApp and phone lines stay read-only for security.`,
  },
};

interface DashboardShellProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onBackToGallery: () => void;
  onRequestQuote: (industryLabel: string) => void;
  onIndustryChange?: (industryLabel: string) => void;
  onExplainModule: (payload: {
    tabId: NavTab;
    moduleTitle: string;
    industryLabel: string;
    businessName: string;
    explanation: string;
  }) => void;
  lang: "es" | "en";
  children: React.ReactNode;
}

export default function DashboardShell({
  activeTab,
  onSelectTab,
  onBackToGallery,
  onRequestQuote,
  onIndustryChange,
  onExplainModule,
  lang,
  children,
}: DashboardShellProps) {
  const {
    activeIndustry,
    setActiveIndustry,
    currentDataset,
    agentConfig,
    voiceAgentConfig,
    whatsappTemplates,
    restaurantTables,
    clinicRooms,
    lawyers,
    realEstateProperties,
    barbers,
    assistantActive,
    setAssistantActive,
    conversations,
    toastMessage,
    showToast,
  } = useApp();

  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const humanAlertCount = conversations.filter((c) => !c.aiEnabled).length;
  const approvedTemplatesCount = whatsappTemplates.filter(
    (t) => t.status === "Aprobada"
  ).length;

  const boardBadgeByIndustry: Record<IndustryKey, string> = {
    clinica: `${clinicRooms.filter((r) => r.status === "Disponible").length}/${clinicRooms.length}`,
    restaurante: `${restaurantTables.filter((t) => t.status === "Disponible").length}/${restaurantTables.length}`,
    abogados: `${lawyers.filter((l) => l.status === "Disponible").length}/${lawyers.length}`,
    inmobiliaria: `${realEstateProperties.filter((p) => p.status === "Disponible para Visita").length}/${realEstateProperties.length}`,
    barberia: `${barbers.filter((b) => b.status === "Disponible").length}/${barbers.length}`,
  };

  const currentBoardMeta = INDUSTRY_BOARD_META[activeIndustry];

  const navItems: {
    id: NavTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number | string;
    badgeTone?: "amber" | "teal";
  }[] = [
    { id: "inicio", label: "Inicio", icon: Home },
    {
      id: currentBoardMeta.tabId,
      label: currentBoardMeta.label,
      icon: currentBoardMeta.icon,
      badge: boardBadgeByIndustry[activeIndustry],
      badgeTone: "teal",
    },
    { id: "horarios", label: "Horarios", icon: CalendarDays },
    {
      id: "conversaciones",
      label: "Conversaciones",
      icon: MessageSquare,
      badge: humanAlertCount > 0 ? humanAlertCount : undefined,
      badgeTone: "amber",
    },
    {
      id: "plantillas",
      label: "Plantillas",
      icon: FileText,
      badge: approvedTemplatesCount > 0 ? approvedTemplatesCount : undefined,
      badgeTone: "teal",
    },
    { id: "llamadas", label: "Llamadas IA", icon: PhoneCall },
    {
      id: "agente_conversacional",
      label: "Agente IA Chat",
      icon: Bot,
      badge: agentConfig.enabled !== false ? "ON" : "OFF",
      badgeTone: agentConfig.enabled !== false ? "teal" : "amber",
    },
    {
      id: "agente_llamadas",
      label: "Agente IA Voz",
      icon: Mic,
      badge: voiceAgentConfig.enabled ? "ON" : "OFF",
      badgeTone: voiceAgentConfig.enabled ? "teal" : "amber",
    },
    { id: "equipo", label: "Equipo y Usuarios", icon: Users },
    { id: "configuracion", label: "Configuración", icon: Settings },
  ];

  const handleIndustrySwitch = (nextInd: IndustryKey) => {
    setActiveIndustry(nextInd);
    const nextOption = INDUSTRY_OPTIONS.find((opt) => opt.key === nextInd);
    if (nextOption && onIndustryChange) {
      onIndustryChange(nextOption.label);
    }
    if (OPERATIONAL_BOARD_TABS.includes(activeTab as OperationalBoardTab)) {
      onSelectTab(INDUSTRY_BOARD_META[nextInd].tabId);
    }
  };

  const triggerModuleHelp = (tabId: NavTab) => {
    const meta = MODULE_AI_EXPLANATIONS[tabId];
    onExplainModule({
      tabId,
      moduleTitle: lang === "es" ? meta.titleEs : meta.titleEn,
      industryLabel: currentDataset.label,
      businessName: currentDataset.businessName,
      explanation:
        lang === "es"
          ? meta.es(currentDataset.businessName)
          : meta.en(currentDataset.businessName),
    });
  };

  const activeModuleMeta = MODULE_AI_EXPLANATIONS[activeTab];

  return (
    <div
      id="fiumi-crm-simulator-shell"
      className="relative rounded-2xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] text-slate-900 shadow-2xl overflow-hidden flex flex-col lg:flex-row min-h-[780px]"
    >
      {/* Mobile Sidebar Overlay */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-950/60 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      {/* Left Sidebar (#0F172A) — Fiumi Connect Customizable Demo Brand */}
      <aside
        className={`fixed inset-y-0 left-0 z-30 w-72 bg-[#0F172A] text-slate-200 flex flex-col justify-between border-r border-slate-800 transition-transform duration-200 lg:translate-x-0 lg:static lg:z-auto lg:shrink-0 ${
          mobileSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col flex-1 min-h-0">
          {/* Fiumi Connect Brand Slot */}
          <div className="px-5 py-4 border-b border-slate-800/80 flex items-center justify-between">
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <div
                className="h-9 w-9 rounded-xl bg-[#7cb342]/20 border border-[#99c047]/40 flex items-center justify-center shrink-0 shadow-inner"
                title="Espacio preparado para el logo de tu empresa"
              >
                <Sparkles className="h-4.5 w-4.5 text-[#99c047]" />
              </div>

              <div className="min-w-0 flex-1">
                <span className="font-extrabold text-sm tracking-tight text-white block truncate">
                  Fiumi Connect
                </span>
                <span className="text-[11px] text-[#99c047] font-medium block truncate">
                  {lang === "es" ? "Demo Personalizable" : "Customizable Demo"}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setMobileSidebarOpen(false)}
              className="lg:hidden p-1.5 text-slate-400 hover:text-white cursor-pointer"
              aria-label="Cerrar menú"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Active Demo Business Card */}
          <div className="px-4 pt-3.5 pb-1">
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3.5 py-2.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-teal-400 block">
                {currentDataset.label}
              </span>
              <p className="text-xs font-extrabold text-white truncate mt-0.5">
                {currentDataset.businessName}
              </p>
              <p className="text-[11px] text-slate-400 truncate mt-0.5 flex items-center gap-1">
                <Bot className="h-3 w-3 text-teal-400 shrink-0" />
                <span className="truncate">{agentConfig.assistantName}</span>
              </p>
            </div>
          </div>

          {/* Primary Navigation with `?` AI Help Icon on EVERY module */}
          <nav
            className="px-3 py-3 space-y-1 overflow-y-auto flex-1"
            aria-label="Navegación del Simulador CRM"
          >
            <div className="px-2.5 pb-1.5 flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-slate-500">
              <span>{lang === "es" ? "Módulos del Panel" : "CRM Modules"}</span>
              <span className="text-[9px] text-slate-400 normal-case font-medium">
                {lang === "es" ? "Pulsa ? para ayuda IA" : "Click ? for AI help"}
              </span>
            </div>

            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <div
                  key={item.id}
                  className={`flex items-center gap-1 rounded-xl border transition-all ${
                    isActive
                      ? "bg-[#0D9488]/20 text-teal-300 border-[#0D9488]/40 shadow-xs"
                      : "text-slate-300 hover:bg-slate-800/70 hover:text-white border-transparent"
                  }`}
                >
                  <button
                    type="button"
                    id={`crm-nav-${item.id}`}
                    onClick={() => {
                      onSelectTab(item.id);
                      setMobileSidebarOpen(false);
                    }}
                    className="flex-1 min-w-0 flex items-center justify-between pl-3 pr-1.5 py-2.5 text-xs sm:text-[13px] font-medium cursor-pointer text-left"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          isActive ? "text-teal-400" : "text-slate-400"
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </div>
                    {item.badge !== undefined && (
                      <span
                        className={`px-1.5 py-0.5 text-[10px] font-bold rounded-full shrink-0 ${
                          item.badgeTone === "teal"
                            ? "bg-teal-500/20 text-teal-300 border border-teal-500/40"
                            : "bg-amber-500 text-slate-950"
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>

                  {/* Module `?` Help Button connected to Fiumi Floating AI Assistant */}
                  <button
                    type="button"
                    id={`crm-help-${item.id}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectTab(item.id);
                      triggerModuleHelp(item.id);
                    }}
                    title={
                      lang === "es"
                        ? `¿Qué hace ${item.label}? Consultar con Asistente IA`
                        : `What does ${item.label} do? Ask AI Assistant`
                    }
                    aria-label={
                      lang === "es"
                        ? `Explicar ${item.label} con Asistente IA`
                        : `Explain ${item.label} with AI Assistant`
                    }
                    className="mr-1.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:bg-[#7cb342]/20 hover:text-[#99c047] transition-colors cursor-pointer"
                  >
                    <HelpCircle className="h-3.5 w-3.5" />
                  </button>
                </div>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer: Back to Industry Gallery & Request Custom CRM */}
        <div className="p-3.5 border-t border-slate-800/80 space-y-2 bg-slate-950/30">
          <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2.5">
            <p className="text-[11px] font-semibold text-teal-300">
              {lang === "es"
                ? "Contrata solo los canales que necesites"
                : "Hire only the channels you need"}
            </p>
            <p className="text-[10px] text-slate-400 mt-0.5 leading-snug">
              {lang === "es"
                ? "Demostración visual personalizable 100% a tu operación."
                : "Visual demo tailored 100% to your business workflows."}
            </p>
          </div>

          <button
            type="button"
            id="crm-sim-back-gallery"
            onClick={onBackToGallery}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-slate-200 hover:text-white text-xs font-semibold border border-slate-700/80 transition-all cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>
              {lang === "es" ? "Volver a todos los rubros" : "Back to all industries"}
            </span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header inside Simulator */}
        <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-xs border-b border-slate-200 px-4 sm:px-6 py-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Left: Mobile Menu + Client Demo Business Name + AI Toggle + Active Module `?` */}
            <div className="flex items-center gap-3 flex-wrap">
              <button
                type="button"
                onClick={() => setMobileSidebarOpen(true)}
                className="lg:hidden p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer"
                aria-label="Abrir menú lateral"
              >
                <Menu className="h-5 w-5" />
              </button>

              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="text-sm sm:text-base font-extrabold text-slate-900 tracking-tight">
                    {currentDataset.businessName}
                  </h2>

                  <button
                    type="button"
                    id="toggle-ai-assistant-status"
                    onClick={() => {
                      const next = !assistantActive;
                      setAssistantActive(next);
                      showToast(
                        next
                          ? `${agentConfig.assistantName} activado: respondiendo chats y llamadas.`
                          : `${agentConfig.assistantName} pausado: las conversaciones pasan directo a tu equipo.`
                      );
                    }}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-all cursor-pointer select-none ${
                      assistantActive
                        ? "bg-teal-50 text-[#0F766E] border-teal-200 hover:bg-teal-100/80"
                        : "bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100/80"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        assistantActive
                          ? "bg-[#0D9488] ring-4 ring-teal-500/20"
                          : "bg-amber-500"
                      }`}
                    />
                    <span className="max-w-[165px] truncate">
                      {agentConfig.assistantName} ·{" "}
                      {assistantActive ? "Activo" : "Pausado"}
                    </span>
                  </button>

                  {/* Contextual `?` Button for Active Screen */}
                  <button
                    type="button"
                    id="crm-active-module-help-btn"
                    onClick={() => triggerModuleHelp(activeTab)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#7cb342]/45 bg-[#7cb342]/10 px-2.5 py-1 text-[11px] font-bold text-[#1e3a2f] hover:bg-[#7cb342]/20 transition-colors cursor-pointer"
                    title={
                      lang === "es"
                        ? "Preguntar al Asistente IA qué hace esta pantalla"
                        : "Ask AI Assistant what this screen does"
                    }
                  >
                    <HelpCircle className="h-3.5 w-3.5 text-[#558b2f]" />
                    <span>
                      {lang === "es"
                        ? `¿Qué hace ${activeModuleMeta.titleEs}?`
                        : `What is ${activeModuleMeta.titleEn}?`}
                    </span>
                  </button>
                </div>
                <p className="text-[11px] text-slate-500 hidden sm:block">
                  {currentDataset.specialty}
                </p>
              </div>
            </div>

            {/* Right: Live Industry Switcher + Request Custom Quote + Alerts Bell */}
            <div className="flex items-center gap-2 flex-wrap">
              <div className="flex items-center gap-1.5 bg-slate-100 border border-slate-200/90 rounded-xl px-2.5 py-1.5">
                <Layers className="h-3.5 w-3.5 text-[#0D9488] shrink-0" />
                <label
                  htmlFor="industry-demo-selector"
                  className="text-[11px] font-bold text-slate-500 hidden xl:inline whitespace-nowrap"
                >
                  Rubro:
                </label>
                <select
                  id="industry-demo-selector"
                  value={activeIndustry}
                  onChange={(e) =>
                    handleIndustrySwitch(e.target.value as IndustryKey)
                  }
                  className="bg-transparent text-xs font-bold text-slate-900 focus:outline-hidden cursor-pointer pr-1"
                  aria-label="Cambiar rubro en demostración"
                >
                  {INDUSTRY_OPTIONS.map((opt) => (
                    <option key={opt.key} value={opt.key}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                id="crm-sim-request-btn"
                onClick={() => onRequestQuote(currentDataset.label)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#1e3a2f] hover:bg-[#2d351f] text-white font-semibold text-xs px-3.5 py-2 shadow-xs transition-all cursor-pointer"
              >
                <Send className="h-3.5 w-3.5 text-[#99c047]" />
                <span>{lang === "es" ? "Solicitar" : "Request"}</span>
              </button>

              <button
                type="button"
                onClick={() => onSelectTab("conversaciones")}
                className="relative p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
                title="Ver conversaciones"
              >
                <Bell className="h-4 w-4" />
                {humanAlertCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-amber-500 text-slate-950 text-[10px] font-bold flex items-center justify-center">
                    {humanAlertCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </header>

        {/* Global System Status Alert Banner */}
        <SystemAlertBanner />

        {/* Toast Notification Banner inside Simulator */}
        {toastMessage && (
          <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 max-w-md rounded-xl bg-[#0F172A] text-white px-4 py-3 shadow-xl border border-teal-500/40 flex items-center gap-3">
            <div className="h-7 w-7 rounded-lg bg-[#0D9488] flex items-center justify-center shrink-0">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <p className="text-xs sm:text-sm font-medium leading-snug">
              {toastMessage}
            </p>
          </div>
        )}

        {/* Active View Content */}
        <div className="flex-1 p-4 sm:p-6 w-full overflow-x-auto">
          {children}
        </div>
      </div>

      {/* Call Transcript Detail Drawer */}
      <CallDetailDrawer />
    </div>
  );
}
