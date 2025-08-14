export default function PlanSelector({ planKey, setPlanKey }) {
  return (
    <div className="w-full flex justify-center items-center mb-6">
      <label className="w-full font-semibold text-white flex items-center gap-3 px-2 py-2">
        <span className="text-base tracking-wide">Plan:</span>
        <span className="relative flex-1 max-w-xs w-full">
          <select
            className="w-full max-w-xs appearance-none rounded-lg border-none px-6 py-2 bg-white/80 text-gray-800 font-bold focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-150 shadow-inner pr-10 cursor-pointer text-ellipsis overflow-hidden"
            value={planKey}
            onChange={e => setPlanKey(e.target.value)}
          >
            <option className="bg-white text-gray-800" value="3day">3-Day</option>
            <option className="bg-white text-gray-800" value="5day">5-Day</option>
            <option className="bg-white text-gray-800" value="6day">6-Day</option>
          </select>
          <svg className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-white opacity-80" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </label>
    </div>
  );
}
