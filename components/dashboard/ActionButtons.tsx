"use client"

import { ShoppingBag, Stethoscope, Bell, Share2 } from "lucide-react"

const actions = [
  {
    icon: ShoppingBag,
    title: "Order Medicine",
    subtitle: "Get medicines delivered",
    color: "bg-[#5b4cff]"
  },
  {
    icon: Stethoscope,
    title: "Consult Doctor",
    subtitle: "Talk to a doctor online",
    color: "bg-[#06b6d4]"
  },
  {
    icon: Bell,
    title: "Set Reminder",
    subtitle: "Never miss your medication",
    color: "bg-[#f59e0b]"
  },
  {
    icon: Share2,
    title: "Share Report",
    subtitle: "Share analysis with family or doctor",
    color: "bg-[#22c55e]"
  }
]

export function ActionButtons() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 lg:gap-4">
      {actions.map((action, index) => (
        <button
          key={index}
          className={`${action.color} rounded-xl p-3 lg:p-4 flex items-center gap-2 lg:gap-3 hover:opacity-90 transition-opacity`}
        >
          <div className="w-8 h-8 lg:w-10 lg:h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
            <action.icon className="w-4 h-4 lg:w-5 lg:h-5 text-white" />
          </div>
          <div className="text-left min-w-0">
            <p className="text-xs lg:text-sm font-medium text-white truncate">{action.title}</p>
            <p className="text-[10px] lg:text-xs text-white/80 truncate hidden sm:block">{action.subtitle}</p>
          </div>
        </button>
      ))}
    </div>
  )
}
