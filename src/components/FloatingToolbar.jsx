import { useState, useEffect, useRef } from 'react'
import { useTheme } from '../contexts/ThemeContext'
import Stopwatch from './Stopwatch'

export default function FloatingToolbar() {
  const { theme, toggleTheme } = useTheme()
  const [isOpen, setIsOpen] = useState(false)
  const [showStopwatch, setShowStopwatch] = useState(false)
  const [isStopwatchMinimized, setIsStopwatchMinimized] = useState(false)
  const toolbarRef = useRef(null)

  // Close toolbar when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (toolbarRef.current && !toolbarRef.current.contains(event.target) && isOpen) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  return (
    <>
      {/* Floating Action Button */}
      <div ref={toolbarRef} className="fixed bottom-6 right-6 z-50">
        {/* Tool Buttons - Show when open */}
        <div className={`flex flex-col gap-3 mb-3 transition-all duration-300 ${
          isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}>
          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className={`w-14 h-14 rounded-full shadow-xl transition-all duration-200 hover:scale-110 flex items-center justify-center text-2xl ${
              theme === 'dark'
                ? 'bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20'
                : 'bg-white border border-gray-200 hover:bg-gray-50 shadow-lg'
            }`}
            title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>

          {/* Stopwatch Button */}
          <button
            onClick={() => {
              if (isStopwatchMinimized) {
                // If stopwatch is minimized, maximize it
                setIsStopwatchMinimized(false)
              } else if (!showStopwatch) {
                // If stopwatch is not showing, show it
                setShowStopwatch(true)
              }
            }}
            className={`w-14 h-14 rounded-full shadow-xl transition-all duration-200 hover:scale-110 flex items-center justify-center text-2xl ${
              theme === 'dark'
                ? 'bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20'
                : 'bg-white border border-gray-200 hover:bg-gray-50 shadow-lg'
            }`}
            title="Stopwatch"
          >
            ⏱️
          </button>
        </div>

        {/* Main FAB Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`w-16 h-16 rounded-full shadow-2xl transition-all duration-300 flex items-center justify-center text-2xl ${
            isOpen ? 'rotate-45' : 'rotate-0'
          } ${
            theme === 'dark'
              ? 'bg-gradient-to-br from-blue-500 to-purple-600 text-white hover:scale-110'
              : 'bg-gradient-to-br from-blue-500 to-purple-600 text-white hover:scale-110'
          }`}
        >
          {isOpen ? '✕' : '⚡'}
        </button>
      </div>

      {/* Stopwatch Component */}
      {showStopwatch && (
        <Stopwatch 
          onClose={() => setShowStopwatch(false)}
          isMinimized={isStopwatchMinimized}
          onMinimizedChange={setIsStopwatchMinimized}
        />
      )}
    </>
  )
}
