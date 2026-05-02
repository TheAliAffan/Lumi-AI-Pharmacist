"use client"

import { Pill, Info } from "lucide-react"

const medicines = [
  {
    name: "Metformin 500mg",
    purpose: "Helps control blood sugar",
    whenToTake: "After breakfast",
    safety: "Safe",
    safetyColor: "green"
  },
  {
    name: "Amoxicillin 500mg",
    purpose: "Fights bacterial infection",
    whenToTake: "After food, 3 times a day",
    safety: "Caution",
    safetyColor: "orange"
  },
  {
    name: "Ibuprofen 400mg",
    purpose: "Relieves pain and fever",
    whenToTake: "After food if needed",
    safety: "High Risk",
    safetyColor: "red"
  },
  {
    name: "Aspirin 75mg",
    purpose: "Helps prevent blood clots",
    whenToTake: "After dinner",
    safety: "Caution",
    safetyColor: "orange"
  }
]

export function MedicinesTable() {
  const getSafetyBadge = (safety: string, color: string) => {
    const colors = {
      green: "bg-[#dcfce7] text-[#22c55e]",
      orange: "bg-[#fef3c7] text-[#f59e0b]",
      red: "bg-[#fee2e2] text-[#ef4444]"
    }
    return colors[color as keyof typeof colors] || colors.green
  }

  const getPillColor = (color: string) => {
    const colors = {
      green: "text-[#22c55e]",
      orange: "text-[#f59e0b]",
      red: "text-[#ef4444]"
    }
    return colors[color as keyof typeof colors] || colors.green
  }

  return (
    <div className="bg-white rounded-2xl p-4 lg:p-6 mb-4 lg:mb-6">
      <h3 className="text-sm lg:text-base font-semibold text-[#1a1a2e] mb-3 lg:mb-4">Your Medicines</h3>
      
      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left py-3 text-xs lg:text-sm font-medium text-[#6b7280]">Medicine</th>
              <th className="text-left py-3 text-xs lg:text-sm font-medium text-[#6b7280]">Purpose (In Simple Words)</th>
              <th className="text-left py-3 text-xs lg:text-sm font-medium text-[#6b7280]">When to Take</th>
              <th className="text-left py-3 text-xs lg:text-sm font-medium text-[#6b7280]">Safety</th>
            </tr>
          </thead>
          <tbody>
            {medicines.map((medicine, index) => (
              <tr key={index} className="border-b border-gray-50 last:border-0">
                <td className="py-3 lg:py-4">
                  <div className="flex items-center gap-2 lg:gap-3">
                    <Pill className={`w-4 h-4 lg:w-5 lg:h-5 ${getPillColor(medicine.safetyColor)}`} />
                    <span className="text-xs lg:text-sm font-medium text-[#1a1a2e]">{medicine.name}</span>
                  </div>
                </td>
                <td className="py-3 lg:py-4 text-xs lg:text-sm text-[#6b7280]">{medicine.purpose}</td>
                <td className="py-3 lg:py-4 text-xs lg:text-sm text-[#6b7280]">{medicine.whenToTake}</td>
                <td className="py-3 lg:py-4">
                  <span className={`inline-flex items-center gap-1 lg:gap-1.5 px-2 lg:px-3 py-0.5 lg:py-1 rounded-full text-[10px] lg:text-xs font-medium ${getSafetyBadge(medicine.safety, medicine.safetyColor)}`}>
                    <span className="w-1 h-1 lg:w-1.5 lg:h-1.5 rounded-full bg-current"></span>
                    {medicine.safety}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-3">
        {medicines.map((medicine, index) => (
          <div key={index} className="border border-gray-100 rounded-xl p-3">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Pill className={`w-4 h-4 ${getPillColor(medicine.safetyColor)}`} />
                <span className="text-sm font-medium text-[#1a1a2e]">{medicine.name}</span>
              </div>
              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium ${getSafetyBadge(medicine.safety, medicine.safetyColor)}`}>
                <span className="w-1 h-1 rounded-full bg-current"></span>
                {medicine.safety}
              </span>
            </div>
            <p className="text-xs text-[#6b7280] mb-1">{medicine.purpose}</p>
            <p className="text-xs text-[#5b4cff]">{medicine.whenToTake}</p>
          </div>
        ))}
      </div>

      {/* Warning Footer */}
      <div className="flex items-start lg:items-center gap-2 mt-3 lg:mt-4 pt-3 lg:pt-4 border-t border-gray-100">
        <Info className="w-4 h-4 text-[#6b7280] flex-shrink-0 mt-0.5 lg:mt-0" />
        <p className="text-[10px] lg:text-xs text-[#6b7280]">
          Take medicines exactly as prescribed. Do not stop or change the dose without doctor advice.
        </p>
      </div>
    </div>
  )
}
