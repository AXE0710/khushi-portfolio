"use client"

import { useEffect, useState } from "react"

export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer)
          setTimeout(onComplete, 500)
          return 100
        }
        return prev + 2
      })
    }, 120)

    return () => clearInterval(timer)
  }, [onComplete])

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 flex items-center justify-center z-50">
      <div className="relative">
        <video src="/dance.mp4" autoPlay loop muted className="w-104 h-104 object-contain" />

       

        {/* Decorative elements */}
        <div className="absolute -top-10 -left-10 w-4 h-4 bg-amber-400 rounded-full animate-ping" />
        <div className="absolute -top-5 -right-8 w-3 h-3 bg-pink-400 rounded-full animate-ping delay-300" />
        <div className="absolute -bottom-5 -left-5 w-2 h-2 bg-cyan-400 rounded-full animate-ping delay-700" />
      </div>

      {/* Loading text and progress */}
      <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 text-center">
        <div className="text-white text-xl font-semibold mb-4">Loading Portfolio...</div>
        <div className="w-64 h-2 bg-white/20 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-amber-400 to-pink-400 transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="text-white/70 text-sm mt-2">{progress}%</div>
      </div>
    </div>
  )
}
