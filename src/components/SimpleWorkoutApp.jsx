import { useState, useEffect } from 'react'
import ExerciseReferenceList from './ExerciseReferenceList'

export default function SimpleWorkoutApp({ workoutData }) {
  const [selectedDay, setSelectedDay] = useState(null)

  useEffect(() => {
    // Select current day of the week by default
    if (workoutData && workoutData.days) {
      const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
      const today = new Date().getDay() // 0 = Sunday, 1 = Monday, etc.
      const currentDayName = daysOfWeek[today]
      
      // Find the day that matches today
      const todayWorkout = workoutData.days.find(day => day.dayOfWeek === currentDayName)
      
      if (todayWorkout) {
        setSelectedDay(todayWorkout)
      } else {
        // Fallback to first non-rest day if something goes wrong
        const firstWorkoutDay = workoutData.days.find(day => day.exercises.length > 0)
        if (firstWorkoutDay) {
          setSelectedDay(firstWorkoutDay)
        }
      }
    }
  }, [workoutData])

  if (!workoutData) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="text-white text-xl">Loading workout plan...</div>
      </div>
    )
  }

  return (
    <div className="max-w-md mx-auto h-full flex flex-col text-white">
      {/* Fixed Header */}
      <header className="flex-shrink-0 pb-4 px-3 bg-gradient-to-b from-gray-900 via-gray-900/95 to-transparent">
        {/* Day Tabs - Show day of week */}
        <nav className="grid grid-cols-7 gap-2 w-full">
          {workoutData.days.map((day) => (
            <button
              key={day.id}
              className={`w-full aspect-square rounded-lg px-1 py-2 text-xs font-bold transition-all duration-200 flex flex-col items-center justify-center
                ${selectedDay?.id === day.id
                  ? 'bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-xl transform scale-110'
                  : 'bg-gray-800/60 text-gray-500 hover:bg-gray-700/80 hover:text-gray-300 hover:scale-105'}
              `}
              onClick={() => setSelectedDay(day)}
            >
              <span className="leading-tight">
                {day.dayOfWeek.slice(0, 3)}
              </span>
            </button>
          ))}
        </nav>
      </header>

      {/* Scrollable Content */}
      <main className="flex-1 overflow-y-auto px-3 pb-6">
        {selectedDay && (
          <>
            <div className="mb-4 sticky top-0 bg-gradient-to-b from-gray-900 via-gray-900/95 to-transparent pt-2 pb-3 -mx-3 px-3 z-10">
              <h3 className="text-xl font-bold mb-1" style={{ color: selectedDay.color }}>
                {selectedDay.name}
              </h3>
              <p className="text-gray-300 text-sm">{selectedDay.focus}</p>
            </div>
            
            {selectedDay.exercises.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🏖️</div>
                <div className="text-white text-2xl font-bold mb-2">Rest Day</div>
                <div className="text-gray-400">Take it easy and let your muscles recover!</div>
              </div>
            ) : (
              <ExerciseReferenceList exercises={selectedDay.exercises} />
            )}
            
            <footer className="text-center text-gray-400 text-xs mt-8 opacity-80">
              Workout Guide 💪
            </footer>
          </>
        )}
      </main>
    </div>
  )
}
