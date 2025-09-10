import { useState } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'

export default function PlanCreator({ onClose, onPlanCreated }) {
  const { user } = useAuth()
  const [planName, setPlanName] = useState('')
  const [planDescription, setPlanDescription] = useState('')
  const [days, setDays] = useState([])
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [currentDay, setCurrentDay] = useState({
    name: '',
    color: 'blue',
    exercises: []
  })
  const [currentExercise, setCurrentExercise] = useState({
    name: '',
    sets: 3,
    reps: 10
  })

  const colors = ['red', 'blue', 'green', 'purple', 'gold', 'brown', 'orange', 'pink']

  const addExerciseToDay = () => {
    if (currentExercise.name.trim()) {
      setCurrentDay(prev => ({
        ...prev,
        exercises: [...prev.exercises, { ...currentExercise }]
      }))
      setCurrentExercise({ name: '', sets: 3, reps: 10 })
    }
  }

  const removeExerciseFromDay = (index) => {
    setCurrentDay(prev => ({
      ...prev,
      exercises: prev.exercises.filter((_, i) => i !== index)
    }))
  }

  const addDayToPlan = () => {
    if (currentDay.name.trim() && currentDay.exercises.length > 0) {
      setDays(prev => [...prev, { ...currentDay }])
      setCurrentDay({
        name: '',
        color: 'blue',
        exercises: []
      })
    }
  }

  const removeDayFromPlan = (index) => {
    setDays(prev => prev.filter((_, i) => i !== index))
  }

  const createPlan = async () => {
    if (!planName.trim() || days.length === 0) {
      setMessage('Please provide a plan name and at least one day with exercises.')
      return
    }

    try {
      setLoading(true)
      setMessage('')

      // Create the workout plan
      const { data: plan, error: planError } = await supabase
        .from('workout_plans')
        .insert([
          {
            client_id: user.id,
            name: planName,
            description: planDescription
          }
        ])
        .select()
        .single()

      if (planError) throw planError

      // Create days and exercises
      for (let dayIndex = 0; dayIndex < days.length; dayIndex++) {
        const day = days[dayIndex]
        
        // Create the day
        const { data: dayData, error: dayError } = await supabase
          .from('workout_days')
          .insert([
            {
              plan_id: plan.id,
              day_name: day.name,
              color: day.color,
              day_order: dayIndex
            }
          ])
          .select()
          .single()

        if (dayError) throw dayError

        // Create exercises for this day
        for (let exerciseIndex = 0; exerciseIndex < day.exercises.length; exerciseIndex++) {
          const exercise = day.exercises[exerciseIndex]
          
          const { error: exerciseError } = await supabase
            .from('exercises')
            .insert([
              {
                day_id: dayData.id,
                name: exercise.name,
                sets: exercise.sets,
                reps: exercise.reps,
                exercise_order: exerciseIndex
              }
            ])

          if (exerciseError) throw exerciseError
        }
      }

      setMessage('Plan created successfully!')
      setTimeout(() => {
        onPlanCreated()
        onClose()
      }, 1500)

    } catch (error) {
      setMessage(`Error creating plan: ${error.message}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20 p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Create New Plan</h2>
          <button
            onClick={onClose}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors"
          >
            Close
          </button>
        </div>

        {message && (
          <div className={`mb-6 p-4 rounded-lg ${
            message.includes('successfully') 
              ? 'bg-green-500/20 border border-green-500/50 text-green-300' 
              : 'bg-red-500/20 border border-red-500/50 text-red-300'
          }`}>
            {message}
          </div>
        )}

        <div className="space-y-8">
          {/* Plan Details */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">Plan Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Plan Name</label>
                <input
                  type="text"
                  value={planName}
                  onChange={(e) => setPlanName(e.target.value)}
                  className="w-full px-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., My Custom Plan"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Description (optional)</label>
                <input
                  type="text"
                  value={planDescription}
                  onChange={(e) => setPlanDescription(e.target.value)}
                  className="w-full px-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Brief description of the plan"
                />
              </div>
            </div>
          </div>

          {/* Current Day Builder */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">Build Day</h3>
            <div className="bg-white/5 rounded-lg p-4 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Day Name</label>
                  <input
                    type="text"
                    value={currentDay.name}
                    onChange={(e) => setCurrentDay(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., Day 1: Chest + Triceps"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Color</label>
                  <div className="grid grid-cols-4 gap-2">
                    {colors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setCurrentDay(prev => ({ ...prev, color }))}
                        className={`w-8 h-8 rounded-full border-2 ${
                          currentDay.color === color ? 'border-white' : 'border-gray-400'
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Exercise Builder */}
              <div>
                <h4 className="text-lg font-medium text-white mb-3">Add Exercises</h4>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                  <div className="md:col-span-2">
                    <input
                      type="text"
                      value={currentExercise.name}
                      onChange={(e) => setCurrentExercise(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full px-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Exercise name"
                    />
                  </div>
                  <div>
                    <input
                      type="number"
                      min="1"
                      value={currentExercise.sets}
                      onChange={(e) => setCurrentExercise(prev => ({ ...prev, sets: parseInt(e.target.value) || 1 }))}
                      className="w-full px-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Sets"
                    />
                  </div>
                  <div>
                    <input
                      type="number"
                      min="1"
                      value={currentExercise.reps}
                      onChange={(e) => setCurrentExercise(prev => ({ ...prev, reps: parseInt(e.target.value) || 1 }))}
                      className="w-full px-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Reps"
                    />
                  </div>
                </div>
                <button
                  onClick={addExerciseToDay}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  Add Exercise
                </button>
              </div>

              {/* Current Day Exercises */}
              {currentDay.exercises.length > 0 && (
                <div>
                  <h4 className="text-lg font-medium text-white mb-3">Current Day Exercises</h4>
                  <div className="space-y-2">
                    {currentDay.exercises.map((exercise, index) => (
                      <div key={index} className="flex justify-between items-center bg-white/10 rounded-lg p-3">
                        <span className="text-white">{exercise.name} ({exercise.sets} sets × {exercise.reps} reps)</span>
                        <button
                          onClick={() => removeExerciseFromDay(index)}
                          className="text-red-400 hover:text-red-300"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={addDayToPlan}
                    className="mt-4 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    Add Day to Plan
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Plan Preview */}
          {days.length > 0 && (
            <div>
              <h3 className="text-xl font-semibold text-white mb-4">Plan Preview</h3>
              <div className="space-y-4">
                {days.map((day, index) => (
                  <div key={index} className="bg-white/10 rounded-lg p-4">
                    <div className="flex justify-between items-center mb-3">
                      <h4 className="text-lg font-medium text-white" style={{ color: day.color }}>
                        {day.name}
                      </h4>
                      <button
                        onClick={() => removeDayFromPlan(index)}
                        className="text-red-400 hover:text-red-300"
                      >
                        Remove Day
                      </button>
                    </div>
                    <div className="space-y-2">
                      {day.exercises.map((exercise, exIndex) => (
                        <div key={exIndex} className="text-gray-300 ml-4">
                          • {exercise.name} ({exercise.sets} sets × {exercise.reps} reps)
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Create Plan Button */}
          <div className="text-center">
            <button
              onClick={createPlan}
              disabled={loading || !planName.trim() || days.length === 0}
              className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating Plan...' : 'Create Plan'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
