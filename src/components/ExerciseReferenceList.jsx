import { useTheme } from '../contexts/ThemeContext'

export default function ExerciseReferenceList({ exercises }) {
  const { theme } = useTheme()

  return (
    <ul className="list-none p-0 m-0 space-y-4">
      {exercises.map((exercise, index) => (
        <li
          key={exercise.id}
          className={`rounded-2xl p-5 shadow-xl transition-all duration-200 hover:scale-[1.02] hover:shadow-2xl ${
            theme === 'dark'
              ? 'bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border border-white/20'
              : 'bg-white border border-gray-200 shadow-lg'
          }`}
        >
          {/* Exercise Number and Name */}
          <div className="flex items-start gap-3 mb-3">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
              {index + 1}
            </div>
            <h4 className={`font-bold text-lg leading-tight flex-1 ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}>
              {exercise.name}
            </h4>
          </div>
          
          {/* Exercise Details */}
          <div className="space-y-2 ml-11">
            <div className="flex items-center gap-2">
              <span className="text-xl">💪</span>
              <span className={`text-xs font-medium uppercase tracking-wide ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
              }`}>Target:</span>
              <span className={`text-sm font-semibold ${
                theme === 'dark' ? 'text-blue-300' : 'text-blue-600'
              }`}>{exercise.targetMuscles}</span>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="text-xl">🎯</span>
              <span className={`text-xs font-medium uppercase tracking-wide ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
              }`}>Sets × Reps:</span>
              <span className={`text-sm font-semibold ${
                theme === 'dark' ? 'text-green-300' : 'text-green-600'
              }`}>{exercise.sets} × {exercise.reps}</span>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="text-xl">🏋️</span>
              <span className={`text-xs font-medium uppercase tracking-wide ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
              }`}>Equipment:</span>
              <span className={`text-sm font-semibold ${
                theme === 'dark' ? 'text-purple-300' : 'text-purple-600'
              }`}>{exercise.equipment}</span>
            </div>
            
            {exercise.restTime > 0 && (
              <div className="flex items-center gap-2">
                <span className="text-xl">⏱️</span>
                <span className={`text-xs font-medium uppercase tracking-wide ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                }`}>Rest:</span>
                <span className={`text-sm font-semibold ${
                  theme === 'dark' ? 'text-orange-300' : 'text-orange-600'
                }`}>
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
