import { useState } from 'react'

export default function RestTimerButton({ onStartRest }) {
  const [showOptions, setShowOptions] = useState(false)
  const [customTime, setCustomTime] = useState(60)

  const presetTimes = [30, 45, 60, 90, 120, 180, 300] // seconds

  const handlePresetTime = (seconds) => {
    onStartRest(seconds)
    setShowOptions(false)
  }

  const handleCustomTime = () => {
    if (customTime > 0) {
      onStartRest(customTime)
      setShowOptions(false)
    }
  }

  return (
    <div className="relative">
      <button
        onClick={() => setShowOptions(!showOptions)}
        className="bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full px-4 py-1.5 text-sm font-bold shadow-md hover:from-blue-600 hover:to-purple-600 transition-all duration-150"
      >
        Rest Timer
      </button>

      {showOptions && (
        <div className="absolute bottom-full right-0 mb-2 bg-white/20 backdrop-blur-md rounded-lg p-4 shadow-2xl border border-white/30 min-w-[200px] z-10">
          <div className="space-y-3">
            <h4 className="text-white font-semibold text-sm">Quick Presets</h4>
            <div className="grid grid-cols-2 gap-2">
              {presetTimes.map((seconds) => (
                <button
                  key={seconds}
                  onClick={() => handlePresetTime(seconds)}
                  className="bg-white/20 hover:bg-white/30 text-white px-3 py-2 rounded text-sm transition-colors"
                >
                  {seconds < 60 ? `${seconds}s` : `${Math.floor(seconds / 60)}m${seconds % 60 ? ` ${seconds % 60}s` : ''}`}
                </button>
              ))}
            </div>

            <div className="border-t border-white/20 pt-3">
              <h4 className="text-white font-semibold text-sm mb-2">Custom Time</h4>
              <div className="flex gap-2">
                <input
                  type="number"
                  min="1"
                  max="600"
                  value={customTime}
                  onChange={(e) => setCustomTime(parseInt(e.target.value) || 1)}
                  className="flex-1 px-3 py-2 bg-white/20 border border-white/30 rounded text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Seconds"
                />
                <button
                  onClick={handleCustomTime}
                  className="bg-green-500 hover:bg-green-600 text-white px-3 py-2 rounded text-sm transition-colors"
                >
                  Start
                </button>
              </div>
            </div>

            <button
              onClick={() => setShowOptions(false)}
              className="w-full bg-gray-500 hover:bg-gray-600 text-white px-3 py-2 rounded text-sm transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
