"use client"

import { Globe, Mic, ChevronDown } from "lucide-react"
import Image from "next/image"

export function Header() {
  return (
    <header className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 lg:mb-6 gap-4">
      <div className="ml-12 lg:ml-0">
        <h1 className="text-xl lg:text-2xl font-semibold text-[#1a1a2e]">
          Hello, Ali <span className="text-xl lg:text-2xl">👋</span>
        </h1>
        <p className="text-[#6b7280] text-xs lg:text-sm mt-1">We&apos;re here to help you stay healthy.</p>
      </div>
      
      <div className="flex items-center gap-2 lg:gap-4 flex-wrap">
        {/* Language Selector */}
        <div className="flex items-center bg-white rounded-lg border border-gray-200 overflow-hidden">
          <button className="flex items-center gap-1.5 lg:gap-2 px-2.5 lg:px-4 py-2 lg:py-2.5 bg-white border-r border-gray-200">
            <Globe className="w-4 h-4 text-[#6b7280]" />
            <span className="text-xs lg:text-sm text-[#1a1a2e]">English</span>
            <ChevronDown className="w-3 h-3 lg:w-4 lg:h-4 text-[#6b7280]" />
          </button>
          <button className="px-2.5 lg:px-4 py-2 lg:py-2.5 text-xs lg:text-sm text-[#6b7280] hover:bg-gray-50">
            اردو
          </button>
        </div>

        {/* Voice Input Button */}
        <button className="flex items-center gap-1.5 lg:gap-2 px-3 lg:px-5 py-2 lg:py-2.5 bg-white border border-gray-200 rounded-full hover:bg-gray-50 transition-colors">
          <Mic className="w-4 h-4 lg:w-5 lg:h-5 text-[#5b4cff]" />
          <span className="text-xs lg:text-sm font-medium text-[#1a1a2e]">Voice Input</span>
        </button>

        {/* User Avatar */}
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="w-9 h-9 lg:w-11 lg:h-11 rounded-full overflow-hidden border-2 border-gray-200">
            <Image
              src="/images/user-avatar.jpg"
              alt="User avatar"
              width={44}
              height={44}
              className="object-cover"
            />
          </div>
          <ChevronDown className="w-4 h-4 text-[#6b7280] hidden sm:block" />
        </div>
      </div>
    </header>
  )
}
