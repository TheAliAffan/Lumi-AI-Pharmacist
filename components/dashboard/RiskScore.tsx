"use client"

import { Sparkles, AlertTriangle, CheckCircle } from "lucide-react"

export function RiskScore() {
  const riskScore = 7.5
  const circumference = 2 * Math.PI * 40
  const progress = (riskScore / 10) * circumference

  return (
    <div className="card-premium p-5">
      <h3 className="text-base font-semibold text-gray-900 mb-4">Prescription Risk Score</h3>
      
      <div className="flex flex-col md:flex-row gap-6">
        {/* Risk Score Circle */}
        <div className="flex-shrink-0 flex justify-center md:justify-start">
          <div className="relative w-[140px] h-[140px]">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              {/* Background circle */}
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="#f3f4f6"
                strokeWidth="10"
              />
              {/* Progress arc */}
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="url(#riskGradient)"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={`${progress} ${circumference}`}
                className="risk-circle-animated"
              />
              <defs>
                <linearGradient id="riskGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#fbbf24" />
                </linearGradient>
              </defs>
            </svg>
            {/* Center text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="flex items-baseline">
                <span className="text-[40px] font-bold text-amber-500 leading-none">7.5</span>
                <span className="text-sm text-gray-400 font-medium">/10</span>
              </div>
              <span className="text-sm font-semibold text-amber-500 mt-1">Moderate Risk</span>
            </div>
          </div>
        </div>

        {/* AI Summary */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2.5">
            <div className="w-5 h-5 rounded-md bg-[#5b4cff]/10 flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 text-[#5b4cff]" />
            </div>
            <h4 className="text-sm font-semibold text-gray-900">AI Summary (In Simple Words)</h4>
          </div>
          <p className="text-sm text-gray-500 leading-relaxed mb-4">
            Your prescription has some important points to note. Some medicines may interact with each other. Please follow the instructions carefully and consult your doctor if you feel unwell.
          </p>

          {/* Warning Cards - Tightly aligned */}
          <div className="grid grid-cols-3 gap-3">
            {/* Drug Interactions */}
            <div className="bg-white border border-gray-100 rounded-xl p-3 hover:border-red-200 hover:shadow-sm transition-all">
              <div className="flex items-center gap-1.5 mb-2">
                <div className="w-5 h-5 rounded-full bg-red-50 flex items-center justify-center">
                  <AlertTriangle className="w-3 h-3 text-red-500" />
                </div>
                <span className="text-xs font-semibold text-red-500">Drug Interactions</span>
              </div>
              <p className="text-xs text-gray-500 leading-snug mb-2">2 interactions found</p>
              <button className="text-xs text-[#5b4cff] font-medium hover:underline">View details</button>
            </div>

            {/* Dose Adjustment */}
            <div className="bg-white border border-gray-100 rounded-xl p-3 hover:border-amber-200 hover:shadow-sm transition-all">
              <div className="flex items-center gap-1.5 mb-2">
                <div className="w-5 h-5 rounded-full bg-amber-50 flex items-center justify-center">
                  <AlertTriangle className="w-3 h-3 text-amber-500" />
                </div>
                <span className="text-xs font-semibold text-amber-500">Dose Adjustment</span>
              </div>
              <p className="text-xs text-gray-500 leading-snug mb-2">1 medicine may need adjustment</p>
              <button className="text-xs text-[#5b4cff] font-medium hover:underline">View details</button>
            </div>

            {/* Warnings */}
            <div className="bg-white border border-gray-100 rounded-xl p-3 hover:border-green-200 hover:shadow-sm transition-all">
              <div className="flex items-center gap-1.5 mb-2">
                <div className="w-5 h-5 rounded-full bg-green-50 flex items-center justify-center">
                  <CheckCircle className="w-3 h-3 text-green-500" />
                </div>
                <span className="text-xs font-semibold text-green-500">Warnings</span>
              </div>
              <p className="text-xs text-gray-500 leading-snug mb-2">1 important warning</p>
              <button className="text-xs text-[#5b4cff] font-medium hover:underline">View details</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
