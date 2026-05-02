"use client"

import { Camera, Upload, Mic } from "lucide-react"

export function ScanPrescription() {
  return (
    <div className="bg-white rounded-2xl p-4 lg:p-6 mb-4 lg:mb-6">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-4 lg:gap-6">
        {/* Prescription Illustration */}
        <div className="flex-shrink-0">
          <div className="relative w-28 h-28 lg:w-36 lg:h-36">
            {/* Clipboard background */}
            <div className="absolute inset-0 bg-[#e0f7fa] rounded-2xl"></div>
            {/* Clipboard */}
            <div className="absolute top-3 left-3 lg:top-4 lg:left-4 w-22 h-22 lg:w-28 lg:h-28">
              <div className="bg-white rounded-lg shadow-sm p-2 lg:p-3 h-full relative">
                {/* Clipboard clip */}
                <div className="absolute -top-1.5 lg:-top-2 left-1/2 -translate-x-1/2 w-6 lg:w-8 h-3 lg:h-4 bg-[#06b6d4] rounded-t-lg"></div>
                {/* Rx symbol */}
                <div className="text-[#06b6d4] font-bold text-lg lg:text-2xl mb-1 lg:mb-2">Rx</div>
                {/* Lines */}
                <div className="space-y-1.5 lg:space-y-2">
                  <div className="h-1 lg:h-1.5 bg-gray-100 rounded w-full"></div>
                  <div className="h-1 lg:h-1.5 bg-gray-100 rounded w-3/4"></div>
                  <div className="h-1 lg:h-1.5 bg-gray-100 rounded w-full"></div>
                  <div className="h-1 lg:h-1.5 bg-gray-100 rounded w-1/2"></div>
                </div>
              </div>
            </div>
            {/* Camera icon */}
            <div className="absolute bottom-1 right-1 lg:bottom-2 lg:right-2 w-10 h-10 lg:w-12 lg:h-12 bg-[#5b4cff] rounded-xl flex items-center justify-center shadow-lg">
              <Camera className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-lg lg:text-xl font-semibold text-[#1a1a2e] mb-1 lg:mb-2">Scan Prescription</h2>
          <p className="text-[#6b7280] text-xs lg:text-sm mb-4 lg:mb-6">
            Upload or capture your prescription<br className="hidden md:block" />
            and get AI-powered analysis.
          </p>

          {/* Action Cards */}
          <div className="grid grid-cols-3 gap-2 lg:gap-4">
            <button className="flex flex-col items-center p-2 lg:p-4 border border-gray-200 rounded-xl hover:border-[#5b4cff] hover:bg-[#f0f0ff] transition-all group">
              <div className="w-10 h-10 lg:w-12 lg:h-12 bg-[#f0f0ff] rounded-xl flex items-center justify-center mb-2 lg:mb-3 group-hover:bg-white">
                <Camera className="w-5 h-5 lg:w-6 lg:h-6 text-[#5b4cff]" />
              </div>
              <span className="text-xs lg:text-sm font-medium text-[#1a1a2e]">Scan via Camera</span>
              <span className="text-[10px] lg:text-xs text-[#6b7280] mt-1 text-center hidden sm:block">Use camera to scan<br />prescription</span>
            </button>

            <button className="flex flex-col items-center p-2 lg:p-4 border border-gray-200 rounded-xl hover:border-[#5b4cff] hover:bg-[#f0f0ff] transition-all group">
              <div className="w-10 h-10 lg:w-12 lg:h-12 bg-[#f0f0ff] rounded-xl flex items-center justify-center mb-2 lg:mb-3 group-hover:bg-white">
                <Upload className="w-5 h-5 lg:w-6 lg:h-6 text-[#5b4cff]" />
              </div>
              <span className="text-xs lg:text-sm font-medium text-[#1a1a2e]">Upload Image</span>
              <span className="text-[10px] lg:text-xs text-[#6b7280] mt-1 text-center hidden sm:block">Upload prescription<br />image</span>
            </button>

            <button className="flex flex-col items-center p-2 lg:p-4 border border-gray-200 rounded-xl hover:border-[#5b4cff] hover:bg-[#f0f0ff] transition-all group">
              <div className="w-10 h-10 lg:w-12 lg:h-12 bg-[#f0f0ff] rounded-xl flex items-center justify-center mb-2 lg:mb-3 group-hover:bg-white">
                <Mic className="w-5 h-5 lg:w-6 lg:h-6 text-[#5b4cff]" />
              </div>
              <span className="text-xs lg:text-sm font-medium text-[#1a1a2e]">Voice Input</span>
              <span className="text-[10px] lg:text-xs text-[#6b7280] mt-1 text-center hidden sm:block">Speak prescription<br />details</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
