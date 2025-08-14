export default function TimerPopup({ timer, onStop }) {
  return (
  <div className="fixed left-1/2 bottom-10 -translate-x-1/2 bg-white/20 backdrop-blur-xl text-white rounded-2xl px-10 py-6 shadow-2xl text-2xl z-50 flex items-center gap-6 animate-fade-in border border-white/30">
      <span>Rest: {timer}s</span>
      <button
        className="bg-red-600 hover:bg-red-700 text-white rounded px-4 py-1 text-base"
        onClick={onStop}
      >
        Stop
      </button>
    </div>
  );
}
