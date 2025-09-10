import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'
import EnhancedExerciseList from './EnhancedExerciseList'
import TimerPopup from './TimerPopup'

export default function DatabaseWorkoutApp() {
  const { user } = useAuth()
  const [plans, setPlans] = useState([])
  const [selectedPlan, setSelectedPlan] = useState(null)
  const [days, setDays] = useState([])
  const [selectedDay, setSelectedDay] = useState(null)
  const [exercises, setExercises] = useState([])
  const [loading, setLoading] = useState(true)
  const [timer, setTimer] = useState(0)
  const [timerActive, setTimerActive] = useState(false)

  useEffect(() => {
    if (user) {
      loadPlans()
    }
  }, [user])

  useEffect(() => {
    if (selectedPlan) {
      loadDays()
    }
  }, [selectedPlan])

  useEffect(() => {
    if (selectedDay) {
      loadExercises()
    }
  }, [selectedDay])

  useEffect(() => {
    let interval
    if (timerActive && timer > 0) {
      interval = setInterval(() => setTimer(t => t - 1), 1000)
    } else if (timer === 0) {
      setTimerActive(false)
    }
    return () => clearInterval(interval)
  }, [timerActive, timer])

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
      if (data && data.length > 0) {
        setSelectedPlan(data[0])
      }
    } catch (error) {
      console.error('Error loading plans:', error)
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
      if (data && data.length > 0) {
        setSelectedDay(data[0])
      }
    } catch (error) {
      console.error('Error loading days:', error)
    }
  }

  const loadExercises = async () => {
    try {
      const { data, error } = await supabase
        .from('exercises')
        .select('*')
        .eq('day_id', selectedDay.id)
        .order('exercise_order', { ascending: true })

      if (error) throw error

      setExercises(data || [])
    } catch (error) {
      console.error('Error loading exercises:', error)
    }
  }

  const startRest = (seconds) => {
    setTimer(seconds)
    setTimerActive(true)
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="text-white text-xl">Loading your workout plans...</div>
      </div>
    )
  }

  if (plans.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="text-white text-xl mb-4">No workout plans found</div>
        <div className="text-gray-400 mb-4">
          {user.is_admin 
            ? "Click 'Migrate' to import your default workout plans, or 'Edit Plans' to create custom ones."
            : "Your admin will set up your workout plans. Please contact them if you need assistance."
          }
        </div>
        {user.is_admin && (
          <div className="text-blue-400 text-sm">
            💡 Tip: Use "Migrate" to import the default 3-day, 5-day, and 6-day plans
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="max-w-md mx-auto min-h-screen flex flex-col bg-gradient-to-br from-gray-900 via-gray-800 to-gray-950 text-white px-3 pb-6 rounded-lg shadow-2xl border border-gray-800">
      <header className="pt-8 pb-4 mb-2">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-3xl font-extrabold tracking-tight drop-shadow-lg bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            {user.username}'s Workout Buddy
          </h2>
        </div>

        {/* Plan Selector */}
        <div className="w-full flex justify-center items-center mb-6">
          <label className="w-full font-semibold text-white flex items-center gap-3 px-2 py-2">
            <span className="text-base tracking-wide">Plan:</span>
            <span className="relative flex-1 max-w-xs w-full">
              <select
                className="w-full max-w-xs appearance-none rounded-lg border-none px-6 py-2 bg-white/80 text-gray-800 font-bold focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-150 shadow-inner pr-10 cursor-pointer text-ellipsis overflow-hidden"
                value={selectedPlan?.id || ''}
                onChange={(e) => {
                  const plan = plans.find(p => p.id === e.target.value)
                  setSelectedPlan(plan)
                }}
              >
                {plans.map((plan) => (
                  <option key={plan.id} value={plan.id} className="bg-white text-gray-800">
                    {plan.name}
                  </option>
                ))}
              </select>
              <svg className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-white opacity-80" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </span>
          </label>
        </div>

        {/* Day Tabs */}
        {days.length > 0 && (
          <nav className="grid grid-cols-3 gap-2 mb-5 px-1 w-full">
            {days.map((day, index) => (
              <button
                key={day.id}
                className={`w-full h-11 rounded-xl px-1.5 py-1 text-base font-semibold transition-all duration-150 shadow-md border flex items-center justify-center
                  ${selectedDay?.id === day.id
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white border-blue-400 scale-105 drop-shadow-lg'
                    : 'bg-white/80 text-gray-700 border-gray-200 hover:bg-blue-100'}
                `}
                style={selectedDay?.id === day.id ? { background: day.color } : {}}
                onClick={() => setSelectedDay(day)}
              >
                {day.day_name.split(':')[0].split('–')[0]}
              </button>
            ))}
          </nav>
        )}
      </header>

      <main className="flex-1">
        {selectedDay && (
          <>
            <h3 className="text-xl font-bold text-center mb-4" style={{ color: selectedDay.color }}>
              {selectedDay.day_name}
            </h3>
            <EnhancedExerciseList
              dayId={selectedDay.id}
              exercises={exercises}
              onRest={startRest}
            />
          </>
        )}
      </main>

      {timerActive && (
        <TimerPopup timer={timer} onStop={() => setTimerActive(false)} />
      )}

      <footer className="text-center text-gray-400 text-xs mt-8 opacity-80">
        Progress saved automatically • Enhanced tracking
      </footer>
    </div>
  )
}
