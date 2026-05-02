"use client"

import { Sparkles, AlertTriangle, CheckCircle } from "lucide-react"

export function RiskScore() {
  return (
    <div className="bg-white rounded-2xl p-5 lg:p-6 mb-4 lg:mb-6">
      <h3 className="text-sm lg:text-base font-semibold text-[#1a1a2e] mb-4">Prescription Risk Score</h3>
      
      <div className="flex flex-col lg:flex-row gap-5 lg:gap-6">
        {/* Risk Score Circle */}
        <div className="flex-shrink-0 flex justify-center lg:justify-start">
          <div className="relative w-32 h-32 lg:w-36 lg:h-36">
            {/* Background circle */}
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="#f0f0f0"
                strokeWidth="8"
              />
              {/* Progress circle - 75% filled for 7.5/10 */}
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="#f59e0b"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${75 * 2.64} ${100 * 2.64}`}
              />
            </svg>
            {/* Center text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="flex items-baseline">
                <span className="text-3xl lg:text-4xl font-bold text-[#f59e0b]">7.5</span>
                <span className="text-xs lg:text-sm text-[#6b7280] ml-0.5">/10</span>
              </div>
              <span className="text-xs lg:text-sm font-medium text-[#f59e0b] mt-0.5">Moderate Risk</span>
            </div>
          </div>
        </div>

        {/* AI Summary */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-4 h-4 lg:w-5 lg:h-5 text-[#5b4cff]" />
            <h3 className="text-sm lg:text-base font-semibold text-[#1a1a2e]">AI Summary (In Simple Words)</h3>
          </div>
          <p className="text-xs lg:text-sm text-[#6b7280] leading-relaxed mb-4">
            Your prescription has some important points to note.
            Some medicines may interact with each other.
            Please follow the instructions carefully and consult
            your doctor if you feel unwell.
          </p>

          {/* Warning Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="border border-gray-100 rounded-xl p-3 lg:p-4">
              <div className="flex items-center gap-2 mb-1.5">
                <div className="w-5 h-5 bg-[#fee2e2] rounded-full flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="w-3 h-3 text-[#ef4444]" />
                </div>
                <span className="text-xs lg:text-sm font-medium text-[#ef4444]">Drug Interactions</span>
              </div>
              <p className="text-xs text-[#6b7280] leading-tight">2 interactions<br />found</p>
              <button className="text-xs text-[#5b4cff] font-medium mt-1.5 hover:underline">View details</button>
            </div>

            <div className="border border-gray-100 rounded-xl p-3 lg:p-4">
              <div className="flex items-center gap-2 mb-1.5">
                <div className="w-5 h-5 bg-[#fef3c7] rounded-full flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="w-3 h-3 text-[#f59e0b]" />
                </div>
                <span className="text-xs lg:text-sm font-medium text-[#f59e0b]">Dose Adjustment</span>
              </div>
              <p className="text-xs text-[#6b7280] leading-tight">1 medicine may<br />need adjustment</p>
              <button className="text-xs text-[#5b4cff] font-medium mt-1.5 hover:underline">View details</button>
            </div>

            <div className="border border-gray-100 rounded-xl p-3 lg:p-4">
              <div className="flex items-center gap-2 mb-1.5">
                <div className="w-5 h-5 bg-[#dcfce7] rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-3 h-3 text-[#22c55e]" />
                </div>
                <span className="text-xs lg:text-sm font-medium text-[#22c55e]">Warnings</span>
              </div>
              <p className="text-xs text-[#6b7280] leading-tight">1 important<br />warning</p>
              <button className="text-xs text-[#5b4cff] font-medium mt-1.5 hover:underline">View details</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
