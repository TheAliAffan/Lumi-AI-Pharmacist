"use client"

import { Phone, Plus } from "lucide-react"

const pharmacies = [
  {
    name: "HealthPlus Pharmacy",
    distance: "0.5 km away",
    status: "Open 24 hours",
    statusColor: "text-[#22c55e]"
  },
  {
    name: "LifeCare Pharmacy",
    distance: "0.8 km away",
    status: "Closes at 10 PM",
    statusColor: "text-[#ef4444]"
  },
  {
    name: "CarePoint Pharmacy",
    distance: "1.2 km away",
    status: "Open 24 hours",
    statusColor: "text-[#22c55e]"
  }
]

export function NearbyPharmacies() {
  return (
    <div className="bg-white rounded-2xl p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold text-[#1a1a2e]">Nearby Pharmacies</h3>
        <button className="text-sm text-[#5b4cff] font-medium hover:underline">View all</button>
      </div>

      <div className="space-y-3">
        {pharmacies.map((pharmacy, index) => (
          <div key={index} className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#f0f0ff] rounded-full flex items-center justify-center">
              <Plus className="w-5 h-5 text-[#5b4cff]" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-[#1a1a2e]">{pharmacy.name}</p>
              <p className="text-xs text-[#6b7280]">{pharmacy.distance}</p>
              <p className={`text-xs ${pharmacy.statusColor}`}>{pharmacy.status}</p>
            </div>
            <button className="w-8 h-8 bg-[#f0f0ff] rounded-full flex items-center justify-center hover:bg-[#e0e0ff] transition-colors">
              <Phone className="w-4 h-4 text-[#5b4cff]" />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
