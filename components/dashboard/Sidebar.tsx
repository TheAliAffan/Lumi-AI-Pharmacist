"use client"

import { useState } from "react"
import { 
  Home, 
  FileText, 
  Pill, 
  AlertTriangle, 
  Bell, 
  User, 
  MessageCircle, 
  Settings,
  Mic,
  X,
  Menu
} from "lucide-react"

const navItems = [
  { icon: Home, label: "Home", active: true },
  { icon: FileText, label: "Scan Prescription", active: false },
  { icon: Pill, label: "My Medicines", active: false },
  { icon: AlertTriangle, label: "Drug Interactions", active: false },
  { icon: Bell, label: "Reminders", active: false },
  { icon: User, label: "Patient Profile", active: false },
  { icon: MessageCircle, label: "AI Chat Assistant", active: false },
  { icon: Settings, label: "Settings", active: false },
]

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Mobile menu button */}
      <button 
        onClick={() => setIsOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-md"
      >
        <Menu className="w-6 h-6 text-[#1a1a2e]" />
      </button>

      {/* Overlay */}
      {isOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        w-[240px] bg-white h-screen flex flex-col border-r border-gray-100 fixed left-0 top-0 z-50
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0
      `}>
        {/* Close button for mobile */}
        <button 
          onClick={() => setIsOpen(false)}
          className="lg:hidden absolute top-4 right-4 p-1"
        >
          <X className="w-5 h-5 text-[#6b7280]" />
        </button>

        {/* Logo */}
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-[#5b4cff] rounded-lg flex items-center justify-center">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#1a1a2e]">Lumi</h1>
            <p className="text-xs text-[#6b7280]">AI Digital Pharmacist</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-2 overflow-y-auto">
          {navItems.map((item, index) => (
            <button
              key={index}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition-colors text-left ${
                item.active 
                  ? "bg-[#f0f0ff] text-[#5b4cff]" 
                  : "text-[#6b7280] hover:bg-gray-50"
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* AI Assistant Card */}
        <div className="mx-4 mb-4">
          <div className="bg-[#e8f4f8] rounded-2xl p-4 relative overflow-hidden min-h-[130px]">
            <div className="relative z-10 max-w-[55%]">
              <p className="text-sm font-semibold text-[#1a1a2e]">
                Hi! I&apos;m Lumi <span className="text-[#f59e0b]">✨</span>
              </p>
              <p className="text-xs text-[#6b7280] mt-1">Your AI Pharmacist</p>
              <p className="text-xs text-[#6b7280]">How can I help you today?</p>
            </div>
            
            {/* Robot mascot - polished production-ready version */}
            <div className="absolute -right-2 -bottom-2">
              <svg width="110" height="120" viewBox="0 0 110 120" fill="none">
                {/* Shadow */}
                <ellipse cx="55" cy="115" rx="25" ry="5" fill="#000" opacity="0.1"/>
                
                {/* Body - rounded pill shape */}
                <path d="M30 70 Q30 50 55 45 Q80 50 80 70 L80 95 Q80 110 55 110 Q30 110 30 95 Z" fill="#22d3ee"/>
                <path d="M35 72 Q35 55 55 50 Q75 55 75 72 L75 90 Q75 100 55 100 Q35 100 35 90 Z" fill="#06b6d4"/>
                
                {/* Belly highlight */}
                <ellipse cx="55" cy="80" rx="12" ry="15" fill="#67e8f9" opacity="0.5"/>
                
                {/* Head */}
                <circle cx="55" cy="35" r="28" fill="#22d3ee"/>
                <circle cx="55" cy="35" r="24" fill="#06b6d4"/>
                
                {/* Face area - lighter */}
                <ellipse cx="55" cy="38" rx="18" ry="16" fill="#67e8f9" opacity="0.3"/>
                
                {/* Eyes - larger, more expressive */}
                <ellipse cx="45" cy="32" rx="6" ry="7" fill="#1a1a2e"/>
                <ellipse cx="65" cy="32" rx="6" ry="7" fill="#1a1a2e"/>
                
                {/* Eye highlights */}
                <circle cx="47" cy="30" r="2.5" fill="white"/>
                <circle cx="67" cy="30" r="2.5" fill="white"/>
                <circle cx="44" cy="34" r="1" fill="white"/>
                <circle cx="64" cy="34" r="1" fill="white"/>
                
                {/* Smile - friendly curved */}
                <path d="M43 44 Q55 54 67 44" stroke="#1a1a2e" strokeWidth="3" fill="none" strokeLinecap="round"/>
                
                {/* Cheek blush */}
                <circle cx="35" cy="40" r="4" fill="#fca5a5" opacity="0.4"/>
                <circle cx="75" cy="40" r="4" fill="#fca5a5" opacity="0.4"/>
                
                {/* Antenna */}
                <rect x="52" y="2" width="6" height="8" rx="3" fill="#06b6d4"/>
                <circle cx="55" cy="2" r="5" fill="#8b5cf6"/>
                <circle cx="55" cy="2" r="3" fill="#a78bfa"/>
                
                {/* Left arm - waving */}
                <ellipse cx="18" cy="65" rx="10" ry="14" fill="#22d3ee" transform="rotate(-30 18 65)"/>
                <ellipse cx="18" cy="65" rx="7" ry="11" fill="#06b6d4" transform="rotate(-30 18 65)"/>
                
                {/* Right arm */}
                <ellipse cx="92" cy="75" rx="10" ry="14" fill="#22d3ee" transform="rotate(20 92 75)"/>
                <ellipse cx="92" cy="75" rx="7" ry="11" fill="#06b6d4" transform="rotate(20 92 75)"/>
                
                {/* Feet hints */}
                <ellipse cx="42" cy="108" rx="8" ry="4" fill="#0891b2"/>
                <ellipse cx="68" cy="108" rx="8" ry="4" fill="#0891b2"/>
              </svg>
            </div>
          </div>
          
          {/* Talk to Lumi button */}
          <button className="w-full mt-3 bg-[#5b4cff] text-white py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-[#4a3de6] transition-colors shadow-lg shadow-[#5b4cff]/25">
            <Mic className="w-5 h-5" />
            <span className="font-medium">Talk to Lumi</span>
          </button>
        </div>
      </aside>
    </>
  )
}
