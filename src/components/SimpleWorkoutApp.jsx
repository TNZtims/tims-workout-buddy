import { useState, useEffect } from 'react'
import ExerciseReferenceList from './ExerciseReferenceList'
import { useTheme } from '../contexts/ThemeContext'

export default function SimpleWorkoutApp({ workoutData }) {
  const { theme } = useTheme()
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
        <div className={`text-xl ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          Loading workout plan...
        </div>
      </div>
    )
  }

  return (
    <div className={`max-w-md mx-auto h-full flex flex-col transition-colors duration-300 ${
      theme === 'dark' ? 'text-white' : 'text-gray-900'
    }`}>
      {/* Fixed Header */}
      <header className={`flex-shrink-0 pb-4 px-3 transition-colors duration-300 ${
        theme === 'dark'
          ? 'bg-gradient-to-b from-gray-900 via-gray-900/95 to-transparent'
          : 'bg-gradient-to-b from-blue-50 via-purple-50/95 to-transparent'
      }`}>
        {/* Day Tabs - Show day of week */}
        <nav className="grid grid-cols-7 gap-2 w-full">
          {workoutData.days.map((day) => (
            <button
              key={day.id}
              className={`w-full aspect-square rounded-lg px-1 py-2 text-xs font-bold transition-all duration-200 flex flex-col items-center justify-center
                ${selectedDay?.id === day.id
                  ? 'bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-xl transform scale-110'
                  : theme === 'dark'
                    ? 'bg-gray-800/60 text-gray-500 hover:bg-gray-700/80 hover:text-gray-300 hover:scale-105'
                    : 'bg-white text-gray-500 hover:bg-gray-100 hover:text-gray-700 hover:scale-105 border border-gray-200'}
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
            <div className={`mb-4 sticky top-0 pt-2 pb-3 -mx-3 px-3 z-10 transition-colors duration-300 ${
              theme === 'dark'
                ? 'bg-gradient-to-b from-gray-900 via-gray-900/95 to-transparent'
                : 'bg-gradient-to-b from-blue-50 via-purple-50/95 to-transparent'
            }`}>
              <h3 className="text-xl font-bold mb-1" style={{ color: selectedDay.color }}>
                {selectedDay.name}
              </h3>
              <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {selectedDay.focus}
              </p>
            </div>
            
            {selectedDay.exercises.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🏖️</div>
                <div className={`text-2xl font-bold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  Rest Day
                </div>
                <div className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
                  Take it easy and let your muscles recover!
                </div>
              </div>
            ) : (
              <ExerciseReferenceList exercises={selectedDay.exercises} />
            )}
            
            <footer className={`text-center text-xs mt-8 opacity-80 ${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Workout Guide 💪
            </footer>
          </>
        )}
      </main>
    </div>
  )
}
