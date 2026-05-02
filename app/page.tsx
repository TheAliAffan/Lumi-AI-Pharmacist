import { Sidebar } from "@/components/dashboard/Sidebar"
import { Header } from "@/components/dashboard/Header"
import { ScanPrescription } from "@/components/dashboard/ScanPrescription"
import { RiskScore } from "@/components/dashboard/RiskScore"
import { MedicinesTable } from "@/components/dashboard/MedicinesTable"
import { ActionButtons } from "@/components/dashboard/ActionButtons"
import { TodaySchedule } from "@/components/dashboard/TodaySchedule"
import { AdherenceProgress } from "@/components/dashboard/AdherenceProgress"
import { NearbyPharmacies } from "@/components/dashboard/NearbyPharmacies"

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="lg:ml-[240px] xl:mr-[320px] p-4 lg:p-6 pt-16 lg:pt-6">
        <Header />
        <ScanPrescription />
        <RiskScore />
        <MedicinesTable />
        <ActionButtons />
        
        {/* Mobile Right Sidebar Content */}
        <div className="xl:hidden space-y-4 mt-4">
          <TodaySchedule />
          <AdherenceProgress />
          <NearbyPharmacies />
        </div>
      </main>

      {/* Right Sidebar - Desktop only */}
      <aside className="hidden xl:block w-[300px] fixed right-0 top-0 h-screen p-4 overflow-y-auto">
        <TodaySchedule />
        <AdherenceProgress />
        <NearbyPharmacies />
      </aside>
    </div>
  )
}
