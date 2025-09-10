import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'
import PlanCreator from './PlanCreator'

export default function PlanEditor({ onClose }) {
  const { user } = useAuth()
  const [plans, setPlans] = useState([])
  const [selectedPlan, setSelectedPlan] = useState(null)
  const [days, setDays] = useState([])
  const [exercises, setExercises] = useState([])
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [editingPlan, setEditingPlan] = useState(false)
  const [editingDay, setEditingDay] = useState(false)
  const [editingExercise, setEditingExercise] = useState(false)
  const [newPlanName, setNewPlanName] = useState('')
  const [newDayName, setNewDayName] = useState('')
  const [newDayColor, setNewDayColor] = useState('blue')
  const [newExerciseName, setNewExerciseName] = useState('')
  const [newExerciseSets, setNewExerciseSets] = useState(3)
  const [newExerciseReps, setNewExerciseReps] = useState(10)
  const [showPlanCreator, setShowPlanCreator] = useState(false)

  const colors = ['red', 'blue', 'green', 'purple', 'gold', 'brown', 'orange', 'pink']

  useEffect(() => {
    loadPlans()
  }, [])

  useEffect(() => {
    if (selectedPlan) {
      loadDays()
    }
  }, [selectedPlan])

  useEffect(() => {
    if (days.length > 0) {
      loadExercises(days[0].id)
    }
  }, [days])

  const loadPlans = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('workout_plans')
        .select('*')
        .eq('client_id', user.id)
        .order('created_at', { ascending: true })

      if (error) throw error
      setPlans(data || [])
    } catch (error) {
      setMessage(`Error loading plans: ${error.message}`)
    } finally {
      setLoading(false)
    }
  }

  const loadDays = async () => {
    try {
      const { data, error } = await supabase
        .from('workout_days')
        .select('*')
        .eq('plan_id', selectedPlan.id)
        .order('day_order', { ascending: true })

      if (error) throw error
      setDays(data || [])
    } catch (error) {
      setMessage(`Error loading days: ${error.message}`)
    }
  }

  const loadExercises = async (dayId) => {
    try {
      const { data, error } = await supabase
        .from('exercises')
        .select('*')
        .eq('day_id', dayId)
        .order('exercise_order', { ascending: true })

      if (error) throw error
      setExercises(data || [])
    } catch (error) {
      setMessage(`Error loading exercises: ${error.message}`)
    }
  }

  const updatePlanName = async () => {
    try {
      const { error } = await supabase
        .from('workout_plans')
        .update({ name: newPlanName })
        .eq('id', selectedPlan.id)

      if (error) throw error

      setMessage('Plan name updated successfully!')
      setEditingPlan(false)
      loadPlans()
    } catch (error) {
      setMessage(`Error updating plan: ${error.message}`)
    }
  }

  const addDay = async () => {
    try {
      const { data, error } = await supabase
        .from('workout_days')
        .insert([
          {
            plan_id: selectedPlan.id,
            day_name: newDayName,
            color: newDayColor,
            day_order: days.length
          }
        ])
        .select()
        .single()

      if (error) throw error

      setMessage('Day added successfully!')
      setNewDayName('')
      setEditingDay(false)
      loadDays()
    } catch (error) {
      setMessage(`Error adding day: ${error.message}`)
    }
  }

  const deleteDay = async (dayId) => {
    if (!confirm('Are you sure you want to delete this day? This will also delete all exercises in this day.')) {
      return
    }

    try {
      const { error } = await supabase
        .from('workout_days')
        .delete()
        .eq('id', dayId)

      if (error) throw error

      setMessage('Day deleted successfully!')
      loadDays()
    } catch (error) {
      setMessage(`Error deleting day: ${error.message}`)
    }
  }

  const addExercise = async (dayId) => {
    try {
      const { data, error } = await supabase
        .from('exercises')
        .insert([
          {
            day_id: dayId,
            name: newExerciseName,
            sets: newExerciseSets,
            reps: newExerciseReps,
            exercise_order: exercises.length
          }
        ])
        .select()
        .single()

      if (error) throw error

      setMessage('Exercise added successfully!')
      setNewExerciseName('')
      setNewExerciseSets(3)
      setNewExerciseReps(10)
      setEditingExercise(false)
      loadExercises(dayId)
    } catch (error) {
      setMessage(`Error adding exercise: ${error.message}`)
    }
  }

  const deleteExercise = async (exerciseId) => {
    if (!confirm('Are you sure you want to delete this exercise?')) {
      return
    }

    try {
      const { error } = await supabase
        .from('exercises')
        .delete()
        .eq('id', exerciseId)

      if (error) throw error

      setMessage('Exercise deleted successfully!')
      loadExercises(days[0].id)
    } catch (error) {
      setMessage(`Error deleting exercise: ${error.message}`)
    }
  }

  const handlePlanCreated = () => {
    loadPlans()
    setShowPlanCreator(false)
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="text-white text-xl">Loading plans...</div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20 p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Plan Editor</h2>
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Plans Column */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-semibold text-white">Plans</h3>
              <button
                onClick={() => setShowPlanCreator(true)}
                className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm transition-colors"
              >
                New Plan
              </button>
            </div>
            <div className="space-y-2">
              {plans.map((plan) => (
                <div
                  key={plan.id}
                  className={`p-3 rounded-lg cursor-pointer transition-colors ${
                    selectedPlan?.id === plan.id 
                      ? 'bg-blue-500/30 border border-blue-400' 
                      : 'bg-white/10 hover:bg-white/20'
                  }`}
                  onClick={() => setSelectedPlan(plan)}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-white font-medium">{plan.name}</span>
                    {selectedPlan?.id === plan.id && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          setEditingPlan(true)
                          setNewPlanName(plan.name)
                        }}
                        className="text-blue-400 hover:text-blue-300 text-sm"
                      >
                        Edit
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Days Column */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-semibold text-white">Days</h3>
              {selectedPlan && (
                <button
                  onClick={() => setEditingDay(true)}
                  className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm transition-colors"
                >
                  Add Day
                </button>
              )}
            </div>
            
            {selectedPlan && (
              <div className="space-y-2">
                {days.map((day) => (
                  <div
                    key={day.id}
                    className="p-3 rounded-lg bg-white/10"
                    style={{ borderLeft: `4px solid ${day.color}` }}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-white font-medium">{day.day_name}</span>
                      <button
                        onClick={() => deleteDay(day.id)}
                        className="text-red-400 hover:text-red-300 text-sm"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Exercises Column */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-semibold text-white">Exercises</h3>
              {days.length > 0 && (
                <button
                  onClick={() => setEditingExercise(true)}
                  className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm transition-colors"
                >
                  Add Exercise
                </button>
              )}
            </div>
            
            {days.length > 0 && (
              <div className="space-y-2">
                {exercises.map((exercise) => (
                  <div
                    key={exercise.id}
                    className="p-3 rounded-lg bg-white/10"
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="text-white font-medium">{exercise.name}</span>
                        <p className="text-gray-300 text-sm">{exercise.sets} sets × {exercise.reps} reps</p>
                      </div>
                      <button
                        onClick={() => deleteExercise(exercise.id)}
                        className="text-red-400 hover:text-red-300 text-sm"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Edit Plan Modal */}
        {editingPlan && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 max-w-md w-full mx-4">
              <h3 className="text-xl font-bold text-white mb-4">Edit Plan Name</h3>
              <input
                type="text"
                value={newPlanName}
                onChange={(e) => setNewPlanName(e.target.value)}
                className="w-full px-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
                placeholder="Enter plan name"
              />
              <div className="flex space-x-4">
                <button
                  onClick={updatePlanName}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  Update
                </button>
                <button
                  onClick={() => setEditingPlan(false)}
                  className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Add Day Modal */}
        {editingDay && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 max-w-md w-full mx-4">
              <h3 className="text-xl font-bold text-white mb-4">Add New Day</h3>
              <input
                type="text"
                value={newDayName}
                onChange={(e) => setNewDayName(e.target.value)}
                className="w-full px-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
                placeholder="Enter day name (e.g., Day 1: Chest + Triceps)"
              />
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">Color</label>
                <div className="grid grid-cols-4 gap-2">
                  {colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setNewDayColor(color)}
                      className={`w-8 h-8 rounded-full border-2 ${
                        newDayColor === color ? 'border-white' : 'border-gray-400'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
              <div className="flex space-x-4">
                <button
                  onClick={addDay}
                  className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  Add Day
                </button>
                <button
                  onClick={() => setEditingDay(false)}
                  className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Add Exercise Modal */}
        {editingExercise && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 max-w-md w-full mx-4">
              <h3 className="text-xl font-bold text-white mb-4">Add New Exercise</h3>
              <input
                type="text"
                value={newExerciseName}
                onChange={(e) => setNewExerciseName(e.target.value)}
                className="w-full px-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
                placeholder="Enter exercise name"
              />
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Sets</label>
                  <input
                    type="number"
                    min="1"
                    value={newExerciseSets}
                    onChange={(e) => setNewExerciseSets(parseInt(e.target.value) || 1)}
                    className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Reps</label>
                  <input
                    type="number"
                    min="1"
                    value={newExerciseReps}
                    onChange={(e) => setNewExerciseReps(parseInt(e.target.value) || 1)}
                    className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="flex space-x-4">
                <button
                  onClick={() => addExercise(days[0].id)}
                  className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  Add Exercise
                </button>
                <button
                  onClick={() => setEditingExercise(false)}
                  className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Plan Creator Modal */}
        {showPlanCreator && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 overflow-y-auto">
            <div className="w-full max-w-6xl mx-4">
              <PlanCreator 
                onClose={() => setShowPlanCreator(false)} 
                onPlanCreated={handlePlanCreated}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
