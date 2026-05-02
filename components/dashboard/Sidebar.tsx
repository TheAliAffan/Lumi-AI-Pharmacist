"use client"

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
  X
} from "lucide-react"

interface NavItem {
  icon: typeof Home
  label: string
  id: string
}

const navItems: NavItem[] = [
  { icon: Home, label: "Home", id: "Home" },
  { icon: FileText, label: "Scan Prescription", id: "Scan Prescription" },
  { icon: Pill, label: "My Medicines", id: "My Medicines" },
  { icon: AlertTriangle, label: "Drug Interactions", id: "Drug Interactions" },
  { icon: Bell, label: "Reminders", id: "Reminders" },
  { icon: User, label: "Patient Profile", id: "Patient Profile" },
  { icon: MessageCircle, label: "AI Chat Assistant", id: "AI Chat Assistant" },
  { icon: Settings, label: "Settings", id: "Settings" },
]

interface SidebarProps {
  activeNav: string
  setActiveNav: (nav: string) => void
  onTalkToLumi: () => void
  onClose: () => void
}

export function Sidebar({ activeNav, setActiveNav, onTalkToLumi, onClose }: SidebarProps) {
  return (
    <aside className="w-[260px] bg-white h-screen flex flex-col border-r border-gray-100/80 shadow-sm">
      {/* Close button for mobile */}
      <button 
        onClick={onClose}
        className="lg:hidden absolute top-4 right-4 p-2 rounded-lg hover:bg-gray-100 transition-colors"
      >
        <X className="w-5 h-5 text-gray-500" />
      </button>

      {/* Logo */}
      <div className="p-6 pb-4 flex items-center gap-3">
        <div className="w-11 h-11 gradient-primary rounded-xl flex items-center justify-center shadow-lg shadow-[#5b4cff]/20">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <div>
          <h1 className="text-xl font-bold text-gray-900 tracking-tight">Lumi</h1>
          <p className="text-xs text-gray-500 font-medium">AI Digital Pharmacist</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-2 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = activeNav === item.id
          return (
            <button
              key={item.id}
              onClick={() => setActiveNav(item.id)}
              className={`w-full nav-item mb-1 ${isActive ? 'active' : 'text-gray-600'}`}
            >
              <item.icon className={`w-[18px] h-[18px] ${isActive ? 'text-[#5b4cff]' : 'text-gray-400'}`} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[13px]">{item.label}</span>
            </button>
          )
        })}
      </nav>

      {/* AI Assistant Card */}
      <div className="mx-3 mb-4">
        <div className="gradient-purple-light rounded-2xl p-4 relative overflow-hidden min-h-[130px] border border-[#e8e8ff]">
          <div className="relative z-10 max-w-[55%]">
            <p className="text-sm font-semibold text-gray-900">
              Hi! I&apos;m Lumi <span className="text-amber-500">✨</span>
            </p>
            <p className="text-xs text-gray-500 mt-1 leading-relaxed">Your AI Pharmacist</p>
            <p className="text-xs text-gray-500 leading-relaxed">How can I help you today?</p>
          </div>
          
          {/* Premium Robot mascot */}
          <div className="absolute -right-1 -bottom-1">
            <svg width="100" height="110" viewBox="0 0 100 110" fill="none">
              {/* Soft shadow */}
              <ellipse cx="50" cy="106" rx="22" ry="4" fill="#000" opacity="0.08"/>
              
              {/* Body */}
              <path d="M28 65 Q28 48 50 43 Q72 48 72 65 L72 88 Q72 100 50 100 Q28 100 28 88 Z" fill="#22d3ee"/>
              <path d="M32 67 Q32 52 50 48 Q68 52 68 67 L68 85 Q68 94 50 94 Q32 94 32 85 Z" fill="#06b6d4"/>
              
              {/* Belly shine */}
              <ellipse cx="50" cy="75" rx="10" ry="12" fill="#67e8f9" opacity="0.6"/>
              
              {/* Head */}
              <circle cx="50" cy="32" r="26" fill="#22d3ee"/>
              <circle cx="50" cy="32" r="22" fill="#06b6d4"/>
              
              {/* Face highlight */}
              <ellipse cx="50" cy="34" rx="16" ry="14" fill="#67e8f9" opacity="0.35"/>
              
              {/* Eyes */}
              <ellipse cx="41" cy="29" rx="5.5" ry="6.5" fill="#1e293b"/>
              <ellipse cx="59" cy="29" rx="5.5" ry="6.5" fill="#1e293b"/>
              
              {/* Eye sparkles */}
              <circle cx="43" cy="27" r="2.2" fill="white"/>
              <circle cx="61" cy="27" r="2.2" fill="white"/>
              <circle cx="40" cy="31" r="1" fill="white" opacity="0.7"/>
              <circle cx="58" cy="31" r="1" fill="white" opacity="0.7"/>
              
              {/* Happy smile */}
              <path d="M40 40 Q50 50 60 40" stroke="#1e293b" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
              
              {/* Rosy cheeks */}
              <circle cx="32" cy="36" r="3.5" fill="#fb7185" opacity="0.35"/>
              <circle cx="68" cy="36" r="3.5" fill="#fb7185" opacity="0.35"/>
              
              {/* Antenna */}
              <rect x="47" y="2" width="6" height="6" rx="3" fill="#06b6d4"/>
              <circle cx="50" cy="2" r="5" fill="#8b5cf6"/>
              <circle cx="50" cy="2" r="3" fill="#a78bfa"/>
              <circle cx="49" cy="1" r="1" fill="white" opacity="0.6"/>
              
              {/* Arms */}
              <ellipse cx="16" cy="58" rx="9" ry="13" fill="#22d3ee" transform="rotate(-25 16 58)"/>
              <ellipse cx="16" cy="58" rx="6" ry="10" fill="#06b6d4" transform="rotate(-25 16 58)"/>
              
              <ellipse cx="84" cy="68" rx="9" ry="13" fill="#22d3ee" transform="rotate(18 84 68)"/>
              <ellipse cx="84" cy="68" rx="6" ry="10" fill="#06b6d4" transform="rotate(18 84 68)"/>
              
              {/* Feet */}
              <ellipse cx="38" cy="99" rx="7" ry="3" fill="#0891b2"/>
              <ellipse cx="62" cy="99" rx="7" ry="3" fill="#0891b2"/>
            </svg>
          </div>
        </div>
        
        {/* Talk to Lumi button */}
        <button 
          onClick={onTalkToLumi}
          className="w-full mt-3 gradient-primary text-white py-3.5 rounded-xl flex items-center justify-center gap-2.5 btn-premium shadow-lg shadow-[#5b4cff]/25"
        >
          <Mic className="w-[18px] h-[18px]" />
          <span className="font-semibold text-sm">Talk to Lumi</span>
        </button>
      </div>
    </aside>
  )
}
