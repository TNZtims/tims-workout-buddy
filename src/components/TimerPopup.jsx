export default function TimerPopup({ timer, onStop }) {
  const formatTime = (seconds) => {
    if (seconds < 60) {
      return `${seconds}s`
    } else {
      const minutes = Math.floor(seconds / 60)
      const remainingSeconds = seconds % 60
      return remainingSeconds > 0 ? `${minutes}m ${remainingSeconds}s` : `${minutes}m`
    }
  }

  return (
    <div className="fixed left-1/2 bottom-10 -translate-x-1/2 bg-white/20 backdrop-blur-xl text-white rounded-2xl px-10 py-6 shadow-2xl text-2xl z-50 flex items-center gap-6 animate-fade-in border border-white/30">
      <div className="text-center">
        <div className="text-sm text-gray-300 mb-1">Rest Timer</div>
        <div className="text-3xl font-bold">{formatTime(timer)}</div>
      </div>
      <button
        className="bg-red-600 hover:bg-red-700 text-white rounded px-4 py-2 text-base font-semibold transition-colors"
        onClick={onStop}
      >
        Stop
      </button>
    </div>
  );
}
