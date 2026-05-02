"use client"

import { Globe, Mic, ChevronDown } from "lucide-react"
import Image from "next/image"

export function Header() {
  return (
    <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      {/* Greeting */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
          Hello, Ali <span className="inline-block animate-[wave_2s_ease-in-out_infinite]">👋</span>
        </h1>
        <p className="text-gray-500 text-sm mt-0.5">We&apos;re here to help you stay healthy.</p>
      </div>
      
      <div className="flex items-center gap-3">
        {/* Language Selector */}
        <div className="flex items-center bg-white rounded-xl border border-gray-200/80 overflow-hidden shadow-sm">
          <button className="flex items-center gap-2 px-3.5 py-2.5 bg-white border-r border-gray-200/80 hover:bg-gray-50 transition-colors">
            <Globe className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">English</span>
            <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
          </button>
          <button className="px-3.5 py-2.5 text-sm font-medium text-gray-500 hover:bg-gray-50 hover:text-gray-700 transition-colors">
            اردو
          </button>
        </div>

        {/* Voice Input Button */}
        <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200/80 rounded-full hover:bg-gray-50 transition-all shadow-sm hover:shadow">
          <div className="w-5 h-5 rounded-full bg-[#5b4cff]/10 flex items-center justify-center">
            <Mic className="w-3.5 h-3.5 text-[#5b4cff]" />
          </div>
          <span className="text-sm font-medium text-gray-700">Voice Input</span>
        </button>

        {/* User Avatar */}
        <div className="flex items-center gap-2 cursor-pointer group">
          <div className="w-11 h-11 rounded-full overflow-hidden ring-2 ring-gray-100 group-hover:ring-[#5b4cff]/20 transition-all">
            <Image
              src="/images/user-avatar.jpg"
              alt="User avatar"
              width={44}
              height={44}
              className="object-cover w-full h-full"
            />
          </div>
          <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-colors hidden sm:block" />
        </div>
      </div>
    </header>
  )
}
