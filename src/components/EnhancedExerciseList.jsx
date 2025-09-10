import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'
import RestTimerButton from './RestTimerButton'

export default function EnhancedExerciseList({ dayId, exercises, onRest }) {
  const { user } = useAuth()
  const [exerciseLogs, setExerciseLogs] = useState({})
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (dayId && user) {
      loadTodaySession()
    }
  }, [dayId, user])

  const loadTodaySession = async () => {
    try {
      setLoading(true)
      
      // Get today's session for this day
      const today = new Date().toISOString().split('T')[0]
      const { data: session, error: sessionError } = await supabase
        .from('workout_sessions')
        .select('id')
        .eq('client_id', user.id)
        .eq('day_id', dayId)
        .eq('session_date', today)
        .single()

      if (sessionError && sessionError.code !== 'PGRST116') {
        throw sessionError
      }

      if (session) {
        // Load exercise logs for this session
        const { data: logs, error: logsError } = await supabase
          .from('exercise_logs')
          .select('*')
          .eq('session_id', session.id)

        if (logsError) {
          throw logsError
        }

        // Convert logs to a map for easy access
        const logsMap = {}
        logs.forEach(log => {
          logsMap[log.exercise_id] = {
            sets_completed: log.sets_completed,
            reps_completed: log.reps_completed,
            notes: log.notes
          }
        })
        setExerciseLogs(logsMap)
      }
    } catch (error) {
      console.error('Error loading session:', error)
    } finally {
      setLoading(false)
    }
  }

  const updateExerciseLog = async (exerciseId, setsCompleted, repsCompleted, notes = '', restTime = 60) => {
    try {
      const today = new Date().toISOString().split('T')[0]
      
      // Get or create today's session
      let { data: session, error: sessionError } = await supabase
        .from('workout_sessions')
        .select('id')
        .eq('client_id', user.id)
        .eq('day_id', dayId)
        .eq('session_date', today)
        .single()

      if (sessionError && sessionError.code === 'PGRST116') {
        // Create new session
        const { data: newSession, error: createError } = await supabase
          .from('workout_sessions')
          .insert([
            {
              client_id: user.id,
              day_id: dayId,
              session_date: today
            }
          ])
          .select()
          .single()

        if (createError) throw createError
        session = newSession
      } else if (sessionError) {
        throw sessionError
      }

        // Update or create exercise log
        const { data: existingLog, error: logError } = await supabase
          .from('exercise_logs')
          .select('id')
          .eq('session_id', session.id)
          .eq('exercise_id', exerciseId)
          .single()

        if (logError && logError.code === 'PGRST116') {
          // Create new log
          const { error: createLogError } = await supabase
            .from('exercise_logs')
            .insert([
              {
                session_id: session.id,
                exercise_id: exerciseId,
                sets_completed: setsCompleted,
                reps_completed: repsCompleted,
                notes: notes
              }
            ])

          if (createLogError) throw createLogError
        } else if (logError) {
          throw logError
        } else {
          // Update existing log
          const { error: updateError } = await supabase
            .from('exercise_logs')
            .update({
              sets_completed: setsCompleted,
              reps_completed: repsCompleted,
              notes: notes
            })
            .eq('id', existingLog.id)

          if (updateError) throw updateError
        }

        // Update exercise rest time if provided
        if (restTime !== 60) {
          const { error: restTimeError } = await supabase
            .from('exercises')
            .update({ rest_time: restTime })
            .eq('id', exerciseId)

          if (restTimeError) console.error('Error updating rest time:', restTimeError)
        }

      // Update local state
      setExerciseLogs(prev => ({
        ...prev,
        [exerciseId]: {
          sets_completed: setsCompleted,
          reps_completed: repsCompleted,
          notes: notes
        }
      }))

    } catch (error) {
      console.error('Error updating exercise log:', error)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="text-white">Loading exercises...</div>
      </div>
    )
  }

  return (
    <ul className="list-none p-0 m-0">
      {exercises.map((exercise) => {
        const log = exerciseLogs[exercise.id] || { sets_completed: 0, reps_completed: 0, notes: '' }
        const isCompleted = log.sets_completed >= exercise.sets

        return (
          <li
            key={exercise.id}
            className={`flex flex-col bg-white/10 backdrop-blur-md mb-3 rounded-2xl p-4 text-base shadow-lg border border-white/10 transition-all duration-150 ${
              isCompleted ? 'opacity-75' : ''
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex-1">
                <h4 className="text-white font-semibold text-lg">{exercise.name}</h4>
                <p className="text-gray-300 text-sm">Target: {exercise.sets} sets × {exercise.reps} reps</p>
              </div>
              <RestTimerButton 
                onStartRest={(seconds) => {
                  onRest(seconds)
                  // Save the rest time preference for this exercise
                  updateExerciseLog(exercise.id, log.sets_completed, log.reps_completed, log.notes, seconds)
                }} 
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Sets Completed
                </label>
                <input
                  type="number"
                  min="0"
                  max={exercise.sets}
                  value={log.sets_completed}
                  onChange={(e) => updateExerciseLog(exercise.id, parseInt(e.target.value) || 0, log.reps_completed, log.notes)}
                  className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded-lg text-white text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Reps Completed
                </label>
                <input
                  type="number"
                  min="0"
                  value={log.reps_completed}
                  onChange={(e) => updateExerciseLog(exercise.id, log.sets_completed, parseInt(e.target.value) || 0, log.notes)}
                  className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded-lg text-white text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="mt-3">
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Notes (optional)
              </label>
              <input
                type="text"
                placeholder="Add notes about this exercise..."
                value={log.notes}
                onChange={(e) => updateExerciseLog(exercise.id, log.sets_completed, log.reps_completed, e.target.value)}
                className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {isCompleted && (
              <div className="mt-3 flex items-center justify-center">
                <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  ✓ Completed!
                </span>
              </div>
            )}
          </li>
        )
      })}
    </ul>
  )
}
