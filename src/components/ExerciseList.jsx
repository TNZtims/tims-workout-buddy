export default function ExerciseList({ exercises, progress, onCheck, onRest }) {
  return (
    <ul className="list-none p-0 m-0">
      {exercises.map((ex, idx) => (
        <li
          key={ex}
          className={`flex items-center justify-between bg-white/10 backdrop-blur-md mb-3 rounded-2xl px-4 py-3 text-base shadow-lg border border-white/10 transition-all duration-150 ${progress[idx] ? 'opacity-50 line-through' : ''}`}
        >
          <label className="flex items-center gap-3 flex-1 cursor-pointer select-none">
            <span className="relative inline-block w-6 h-6">
              <input
                type="checkbox"
                checked={progress[idx]}
                onChange={() => onCheck(idx)}
                className="peer appearance-none w-6 h-6 border-2 border-green-400 rounded-lg bg-white checked:bg-gradient-to-br checked:from-green-400 checked:to-green-600 checked:border-green-600 transition-all duration-200 focus:ring-2 focus:ring-green-300 shadow-sm"
              />
              <svg
                className="pointer-events-none absolute left-1/2 top-1/2 w-4 h-4 text-white opacity-0 peer-checked:opacity-100 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="5 11 9 15 15 7" />
              </svg>
            </span>
            <span className="text-base font-medium tracking-wide">{ex}</span>
          </label>
          <button
            className="ml-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full px-4 py-1.5 text-sm font-bold shadow-md hover:from-blue-600 hover:to-purple-600 transition-all duration-150"
            onClick={() => onRest(60)}
          >
            Rest 60s
          </button>
        </li>
      ))}
    </ul>
  );
}
