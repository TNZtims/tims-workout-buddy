export default function ExerciseReferenceList({ exercises }) {
  return (
    <ul className="list-none p-0 m-0 space-y-4">
      {exercises.map((exercise, index) => (
        <li
          key={exercise.id}
          className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-2xl p-5 shadow-xl border border-white/20 transition-all duration-200 hover:scale-[1.02] hover:shadow-2xl"
        >
          {/* Exercise Number and Name */}
          <div className="flex items-start gap-3 mb-3">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
              {index + 1}
            </div>
            <h4 className="text-white font-bold text-lg leading-tight flex-1">{exercise.name}</h4>
          </div>
          
          {/* Exercise Details */}
          <div className="space-y-2 ml-11">
            <div className="flex items-center gap-2">
              <span className="text-xl">💪</span>
              <span className="text-gray-400 text-xs font-medium uppercase tracking-wide">Target:</span>
              <span className="text-blue-300 text-sm font-semibold">{exercise.targetMuscles}</span>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="text-xl">🎯</span>
              <span className="text-gray-400 text-xs font-medium uppercase tracking-wide">Sets × Reps:</span>
              <span className="text-green-300 text-sm font-semibold">{exercise.sets} × {exercise.reps}</span>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="text-xl">🏋️</span>
              <span className="text-gray-400 text-xs font-medium uppercase tracking-wide">Equipment:</span>
              <span className="text-purple-300 text-sm font-semibold">{exercise.equipment}</span>
            </div>
            
            {exercise.restTime > 0 && (
              <div className="flex items-center gap-2">
                <span className="text-xl">⏱️</span>
                <span className="text-gray-400 text-xs font-medium uppercase tracking-wide">Rest:</span>
                <span className="text-orange-300 text-sm font-semibold">
                  {exercise.restTime >= 60 
                    ? `${Math.floor(exercise.restTime / 60)}min${exercise.restTime % 60 ? ` ${exercise.restTime % 60}s` : ''}`
                    : `${exercise.restTime}s`
                  }
                </span>
              </div>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}
