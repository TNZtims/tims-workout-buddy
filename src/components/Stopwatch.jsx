import { useState, useEffect, useRef } from 'react'
import { useTheme } from '../contexts/ThemeContext'

export default function Stopwatch({ onClose, isMinimized, onMinimizedChange }) {
  const { theme } = useTheme()
  const [time, setTime] = useState(0) // in milliseconds
  const [isRunning, setIsRunning] = useState(false)
  const intervalRef = useRef(null)

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTime(prevTime => prevTime + 10)
      }, 10)
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isRunning])

  const handleStartPause = () => {
    setIsRunning(!isRunning)
  }

  const handleReset = () => {
    setIsRunning(false)
    setTime(0)
  }

  const formatTime = (milliseconds) => {
    const totalSeconds = Math.floor(milliseconds / 1000)
    const minutes = Math.floor(totalSeconds / 60)
    const seconds = totalSeconds % 60
    const ms = Math.floor((milliseconds % 1000) / 10)
    
    return {
      minutes: String(minutes).padStart(2, '0'),
      seconds: String(seconds).padStart(2, '0'),
      milliseconds: String(ms).padStart(2, '0')
    }
  }

  const { minutes, seconds, milliseconds } = formatTime(time)

  // Minimized View
  if (isMinimized) {
    return (
      <div className={`fixed bottom-6 left-6 z-40 transition-all duration-300 ${
        theme === 'dark'
          ? 'bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border border-white/20'
          : 'bg-white border border-gray-200 shadow-xl'
      } rounded-2xl p-4 cursor-pointer hover:scale-105`}
        onClick={() => onMinimizedChange(false)}
      >
        <div className={`flex items-center gap-3 ${
          theme === 'dark' ? 'text-white' : 'text-gray-900'
        }`}>
          <span className="text-2xl">⏱️</span>
          <div className="font-mono text-lg font-bold">
            {minutes}:{seconds}
          </div>
          {isRunning && (
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
          )}
        </div>
      </div>
    )
  }

  // Full Modal View
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className={`w-full max-w-sm rounded-3xl shadow-2xl transition-all duration-300 ${
        theme === 'dark'
          ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 border border-white/20'
          : 'bg-white border border-gray-200'
      }`}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 pb-4">
          <h2 className={`text-xl font-bold ${
            theme === 'dark' ? 'text-white' : 'text-gray-900'
          }`}>
            Stopwatch
          </h2>
          <div className="flex gap-2">
            <button
              onClick={() => onMinimizedChange(true)}
              className={`w-8 h-8 rounded-full transition-all duration-200 hover:scale-110 flex items-center justify-center ${
                theme === 'dark'
                  ? 'bg-white/10 hover:bg-white/20 text-white'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              }`}
              title="Minimize"
            >
              −
            </button>
            <button
              onClick={onClose}
              className={`w-8 h-8 rounded-full transition-all duration-200 hover:scale-110 flex items-center justify-center ${
                theme === 'dark'
                  ? 'bg-white/10 hover:bg-white/20 text-white'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              }`}
              title="Close"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Time Display */}
        <div className="px-6 py-8">
          <div className={`text-center font-mono text-6xl font-bold mb-2 ${
            theme === 'dark' ? 'text-white' : 'text-gray-900'
          }`}>
            {minutes}:{seconds}
          </div>
          <div className={`text-center font-mono text-2xl ${
            theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
          }`}>
            .{milliseconds}
          </div>
        </div>

        {/* Controls */}
        <div className="flex gap-3 px-6 pb-6">
          <button
            onClick={handleStartPause}
            className={`flex-1 py-4 rounded-xl font-bold text-lg transition-all duration-200 hover:scale-105 shadow-lg ${
              isRunning
                ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white'
                : 'bg-gradient-to-r from-green-500 to-emerald-500 text-white'
            }`}
          >
            {isRunning ? '⏸ Pause' : '▶ Start'}
          </button>
          <button
            onClick={handleReset}
            className={`flex-1 py-4 rounded-xl font-bold text-lg transition-all duration-200 hover:scale-105 ${
              theme === 'dark'
                ? 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
                : 'bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-300'
            }`}
          >
            🔄 Reset
          </button>
        </div>
      </div>
    </div>
  )
}
