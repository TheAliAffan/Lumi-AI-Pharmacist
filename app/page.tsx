"use client"

import { useState } from "react"
import { Sidebar } from "@/components/dashboard/Sidebar"
import { Header } from "@/components/dashboard/Header"
import { ScanPrescription } from "@/components/dashboard/ScanPrescription"
import { RiskScore } from "@/components/dashboard/RiskScore"
import { MedicinesTable } from "@/components/dashboard/MedicinesTable"
import { ActionButtons } from "@/components/dashboard/ActionButtons"
import { TodaySchedule } from "@/components/dashboard/TodaySchedule"
import { AdherenceProgress } from "@/components/dashboard/AdherenceProgress"
import { NearbyPharmacies } from "@/components/dashboard/NearbyPharmacies"
import { AIChatModal } from "@/components/modals/AIChatModal"
import { ScanModal } from "@/components/modals/ScanModal"
import { ReminderModal } from "@/components/modals/ReminderModal"
import { Menu } from "lucide-react"

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [chatOpen, setChatOpen] = useState(false)
  const [scanOpen, setScanOpen] = useState(false)
  const [reminderOpen, setReminderOpen] = useState(false)
  const [activeNav, setActiveNav] = useState("Home")

  return (
    <div className="page-gradient min-h-screen">
      <div className="flex h-screen overflow-hidden">
        {/* Mobile sidebar overlay */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside className={`
          fixed lg:static inset-y-0 left-0 z-50 w-[260px] transform transition-transform duration-300 ease-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}>
          <Sidebar 
            activeNav={activeNav}
            setActiveNav={setActiveNav}
            onTalkToLumi={() => setChatOpen(true)}
            onClose={() => setSidebarOpen(false)}
          />
        </aside>

        {/* Main content area */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          {/* Mobile header bar */}
          <div className="lg:hidden flex items-center justify-between p-4 bg-white/80 backdrop-blur-sm border-b border-gray-100/50">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-xl hover:bg-gray-50 transition-colors"
            >
              <Menu className="w-6 h-6 text-gray-600" />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
                <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
              </div>
              <span className="font-bold text-lg text-gray-900">Lumi</span>
            </div>
            <div className="w-10" />
          </div>

          {/* Scrollable content */}
          <div className="flex-1 overflow-y-auto">
            <div className="flex flex-col xl:flex-row">
              {/* Main content */}
              <main className="flex-1 p-4 lg:p-6 space-y-5">
                <Header />
                <ScanPrescription onScanClick={() => setScanOpen(true)} />
                <RiskScore />
                <MedicinesTable />
                <ActionButtons 
                  onSetReminder={() => setReminderOpen(true)}
                  onConsultDoctor={() => setChatOpen(true)}
                />
              </main>

              {/* Right sidebar */}
              <aside className="w-full xl:w-[320px] p-4 lg:p-6 xl:pl-0 xl:pr-6 space-y-5 xl:pt-6">
                <TodaySchedule />
                <AdherenceProgress />
                <NearbyPharmacies />
              </aside>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <AIChatModal open={chatOpen} onClose={() => setChatOpen(false)} />
      <ScanModal open={scanOpen} onClose={() => setScanOpen(false)} />
      <ReminderModal open={reminderOpen} onClose={() => setReminderOpen(false)} />
    </div>
  )
}
