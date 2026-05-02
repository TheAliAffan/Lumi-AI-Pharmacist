"use client"

import { Sun, Moon, Clock, Check } from "lucide-react"

const scheduleItems = [
  {
    time: "8:00 AM",
    medicine: "Metformin 500mg",
    icon: Sun,
    iconColor: "text-[#f59e0b]",
    status: "Taken",
    statusColor: "text-[#22c55e]",
    bgColor: "bg-[#fef3c7]"
  },
  {
    time: "1:00 PM",
    medicine: "Amoxicillin 500mg",
    icon: Sun,
    iconColor: "text-[#f59e0b]",
    status: "Due",
    statusColor: "text-[#f59e0b]",
    bgColor: "bg-[#fef3c7]"
  },
  {
    time: "8:00 PM",
    medicine: "Aspirin 75mg",
    icon: Moon,
    iconColor: "text-[#6b7280]",
    status: "Due",
    statusColor: "text-[#f59e0b]",
    bgColor: "bg-[#f3f4f6]"
  }
]

export function TodaySchedule() {
  return (
    <div className="bg-white rounded-2xl p-5 mb-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold text-[#1a1a2e]">Today&apos;s Schedule</h3>
        <button className="text-sm text-[#5b4cff] font-medium hover:underline">View all</button>
      </div>

      <div className="space-y-3">
        {scheduleItems.map((item, index) => (
          <div key={index} className="flex items-center gap-3">
            <div className={`w-10 h-10 ${item.bgColor} rounded-full flex items-center justify-center`}>
              <item.icon className={`w-5 h-5 ${item.iconColor}`} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-[#5b4cff]">{item.time}</p>
              <p className="text-sm text-[#1a1a2e]">{item.medicine}</p>
            </div>
            <div className="flex items-center gap-1">
              <span className={`text-sm ${item.statusColor}`}>{item.status}</span>
              {item.status === "Taken" ? (
                <Check className="w-4 h-4 text-[#22c55e]" />
              ) : (
                <Clock className="w-4 h-4 text-[#f59e0b]" />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
