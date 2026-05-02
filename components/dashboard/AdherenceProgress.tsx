"use client"

export function AdherenceProgress() {
  const percentage = 85
  const circumference = 2 * Math.PI * 45

  return (
    <div className="bg-white rounded-2xl p-5 mb-4">
      <h3 className="text-base font-semibold text-[#1a1a2e] mb-4">Adherence Progress</h3>
      
      <div className="flex flex-col items-center">
        <div className="relative w-32 h-32">
          {/* Background circle */}
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="#f0f0f0"
              strokeWidth="8"
            />
            {/* Progress circle */}
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="#22c55e"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={circumference - (percentage / 100) * circumference}
            />
          </svg>
          {/* Star at the end of progress */}
          <div 
            className="absolute w-5 h-5 bg-[#f59e0b] rounded-full flex items-center justify-center"
            style={{
              top: '8px',
              right: '25px',
            }}
          >
            <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          </div>
          {/* Center text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-[#22c55e]">{percentage}%</span>
          </div>
        </div>
        
        <p className="text-sm font-medium text-[#1a1a2e] mt-3">Great job!</p>
        <p className="text-xs text-[#6b7280]">Keep it up 🎉</p>
      </div>
    </div>
  )
}
