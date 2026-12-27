import React, { useEffect, useState } from "react";
import { AppProvider, useApp } from "@crm/context/AppContext";
import { IndustryKey } from "@crm/types/schema";
import DashboardShell, {
  INDUSTRY_BOARD_META,
  NavTab,
  OPERATIONAL_BOARD_TABS,
  OperationalBoardTab,
} from "@crm/components/DashboardShell";
import HomeView from "@crm/components/views/HomeView";
import ClinicRoomsView from "@crm/components/views/ClinicRoomsView";
import RestaurantTablesView from "@crm/components/views/RestaurantTablesView";
import LawyersView from "@crm/components/views/LawyersView";
import BarbersView from "@crm/components/views/BarbersView";
import RealEstateView from "@crm/components/views/RealEstateView";
import ScheduleView from "@crm/components/views/ScheduleView";
import ConversationsView from "@crm/components/views/ConversationsView";
import TemplatesView from "@crm/components/views/TemplatesView";
import CallsView from "@crm/components/views/CallsView";
import AgentView from "@crm/components/views/AgentView";
import VoiceAgentView from "@crm/components/views/VoiceAgentView";
import TeamView from "@crm/components/views/TeamView";
import SettingsView from "@crm/components/views/SettingsView";

export interface FiumiCRMSimulatorProps {
  initialIndustry: IndustryKey;
  initialTab?: NavTab;
  lang: "es" | "en";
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
}

function SimulatorInner({
  initialTab,
  lang,
  onBackToGallery,
  onRequestQuote,
  onIndustryChange,
  onExplainModule,
}: Omit<FiumiCRMSimulatorProps, "initialIndustry">) {
  const { activeIndustry } = useApp();
  const [activeTab, setActiveTab] = useState<NavTab>(
    initialTab || INDUSTRY_BOARD_META[activeIndustry].tabId
  );

  // Keep operational board tab synchronized when user switches industry inside the simulator
  useEffect(() => {
    if (OPERATIONAL_BOARD_TABS.includes(activeTab as OperationalBoardTab)) {
      const expectedBoardTab = INDUSTRY_BOARD_META[activeIndustry].tabId;
      if (activeTab !== expectedBoardTab) {
        setActiveTab(expectedBoardTab);
      }
    }
  }, [activeTab, activeIndustry]);

  return (
    <DashboardShell
      activeTab={activeTab}
      onSelectTab={setActiveTab}
      onBackToGallery={onBackToGallery}
      onRequestQuote={onRequestQuote}
      onIndustryChange={onIndustryChange}
      onExplainModule={onExplainModule}
      lang={lang}
    >
      {activeTab === "inicio" && <HomeView onNavigate={setActiveTab} />}
      {activeTab === "reservas_clinica" && activeIndustry === "clinica" && (
        <ClinicRoomsView />
      )}
      {activeTab === "mesas" && activeIndustry === "restaurante" && (
        <RestaurantTablesView />
      )}
      {activeTab === "abogados_consultas" && activeIndustry === "abogados" && (
        <LawyersView />
      )}
      {activeTab === "propiedades_visitas" &&
        activeIndustry === "inmobiliaria" && <RealEstateView />}
      {activeTab === "barberos_turnos" && activeIndustry === "barberia" && (
        <BarbersView />
      )}
      {activeTab === "horarios" && <ScheduleView />}
      {activeTab === "conversaciones" && <ConversationsView />}
      {activeTab === "plantillas" && <TemplatesView />}
      {activeTab === "llamadas" && <CallsView />}
      {activeTab === "agente_conversacional" && <AgentView />}
      {activeTab === "agente_llamadas" && <VoiceAgentView />}
      {activeTab === "equipo" && <TeamView />}
      {activeTab === "configuracion" && <SettingsView />}
    </DashboardShell>
  );
}

export default function FiumiCRMSimulator({
  initialIndustry,
  initialTab,
  lang,
  onBackToGallery,
  onRequestQuote,
  onIndustryChange,
  onExplainModule,
}: FiumiCRMSimulatorProps) {
  return (
    <AppProvider initialIndustry={initialIndustry}>
      <SimulatorInner
        initialTab={initialTab}
        lang={lang}
        onBackToGallery={onBackToGallery}
        onRequestQuote={onRequestQuote}
        onIndustryChange={onIndustryChange}
        onExplainModule={onExplainModule}
      />
    </AppProvider>
  );
}
