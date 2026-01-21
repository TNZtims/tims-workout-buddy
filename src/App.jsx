import { useState } from 'react'
import SimpleWorkoutApp from './components/SimpleWorkoutApp'
import FloatingToolbar from './components/FloatingToolbar'
import timWorkout from './data/tim-workout.json'
import gwenWorkout from './data/gwen-workout.json'
import { useTheme } from './contexts/ThemeContext'
import './App.css'

export default function App() {
  const { theme } = useTheme()
  const [selectedPerson, setSelectedPerson] = useState(() => {
    // Load from localStorage or default to Tim
    return localStorage.getItem('selected-person') || 'tim'
  })

  const workoutData = selectedPerson === 'tim' ? timWorkout : gwenWorkout

  const handlePersonChange = (person) => {
    setSelectedPerson(person)
    localStorage.setItem('selected-person', person)
  }

  return (
    <div className={`h-screen overflow-hidden flex flex-col transition-colors duration-300 ${
      theme === 'dark' 
        ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-950' 
        : 'bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50'
    }`}>
      <div className="flex-shrink-0 py-6 px-4">
        <div className="max-w-md mx-auto">
          {/* Person Selector */}
          <div className="flex justify-center items-center gap-3">
            <button
              onClick={() => handlePersonChange('tim')}
              className={`px-6 py-3 w-full font-bold text-base transition-all duration-200 shadow-xl ${
                selectedPerson === 'tim'
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white scale-110 shadow-blue-500/50'
                  : theme === 'dark'
                    ? 'bg-white/10 text-gray-400 hover:bg-white/20 hover:text-white border border-white/10'
                    : 'bg-white text-gray-600 hover:bg-gray-100 hover:text-gray-900 border border-gray-200'
              }`}
            >
              💪 Tim
            </button>
            <button
              onClick={() => handlePersonChange('gwen')}
              className={`px-6 py-3 w-full font-bold text-base transition-all duration-200 shadow-xl ${
                selectedPerson === 'gwen'
                  ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white scale-110 shadow-pink-500/50'
                  : theme === 'dark'
                    ? 'bg-white/10 text-gray-400 hover:bg-white/20 hover:text-white border border-white/10'
                    : 'bg-white text-gray-600 hover:bg-gray-100 hover:text-gray-900 border border-gray-200'
              }`}
            >
              💖 Gwen
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-hidden">
        <SimpleWorkoutApp workoutData={workoutData} key={selectedPerson} />
      </div>

      {/* Floating Toolbar */}
      <FloatingToolbar />
    </div>
  )
}
