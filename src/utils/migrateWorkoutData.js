import { supabase } from '../lib/supabase'
import { PLANS } from '../data/plans'

export const migrateWorkoutData = async (clientId) => {
  try {
    console.log('Starting workout data migration for client:', clientId)
    
    // Get the client data to make sure they exist
    const { data: client, error: clientError } = await supabase
      .from('clients')
      .select('*')
      .eq('id', clientId)
      .single()

    if (clientError || !client) {
      throw new Error('Client not found')
    }

    console.log('Migrating data for client:', client.username)

    // Migrate each plan
    for (const [planKey, planData] of Object.entries(PLANS)) {
      await migratePlan(clientId, planKey, planData)
    }

    console.log('Workout data migration completed successfully!')
    return { success: true, message: 'Workout data migrated successfully' }
  } catch (error) {
    console.error('Error migrating workout data:', error)
    return { success: false, error: error.message }
  }
}

const migratePlan = async (clientId, planKey, planData) => {
  try {
    console.log(`Migrating plan: ${planKey}`)

    // Create the workout plan
    const { data: plan, error: planError } = await supabase
      .from('workout_plans')
      .insert([
        {
          client_id: clientId,
          name: `${planKey.charAt(0).toUpperCase() + planKey.slice(1)} Plan`,
          description: `Migrated ${planKey} workout plan`
        }
      ])
      .select()
      .single()

    if (planError) {
      throw new Error(`Error creating plan: ${planError.message}`)
    }

    console.log(`Created plan: ${plan.name}`)

    // Migrate each day in the plan
    for (let dayIndex = 0; dayIndex < planData.length; dayIndex++) {
      const dayData = planData[dayIndex]
      await migrateDay(plan.id, dayData, dayIndex)
    }
  } catch (error) {
    console.error(`Error migrating plan ${planKey}:`, error)
    throw error
  }
}

const migrateDay = async (planId, dayData, dayOrder) => {
  try {
    console.log(`Migrating day: ${dayData.day}`)

    // Create the workout day
    const { data: day, error: dayError } = await supabase
      .from('workout_days')
      .insert([
        {
          plan_id: planId,
          day_name: dayData.day,
          color: dayData.color,
          day_order: dayOrder
        }
      ])
      .select()
      .single()

    if (dayError) {
      throw new Error(`Error creating day: ${dayError.message}`)
    }

    console.log(`Created day: ${day.day_name}`)

    // Migrate each exercise in the day
    for (let exerciseIndex = 0; exerciseIndex < dayData.exercises.length; exerciseIndex++) {
      const exerciseName = dayData.exercises[exerciseIndex]
      await migrateExercise(day.id, exerciseName, exerciseIndex)
    }
  } catch (error) {
    console.error(`Error migrating day ${dayData.day}:`, error)
    throw error
  }
}

const migrateExercise = async (dayId, exerciseName, exerciseOrder) => {
  try {
    // Parse sets and reps from exercise name (e.g., "Bench Press – 3x8")
    const { sets, reps, cleanName } = parseExerciseName(exerciseName)

    // Create the exercise
    const { data: exercise, error: exerciseError } = await supabase
      .from('exercises')
      .insert([
        {
          day_id: dayId,
          name: cleanName,
          sets: sets,
          reps: reps,
          exercise_order: exerciseOrder
        }
      ])
      .select()
      .single()

    if (exerciseError) {
      throw new Error(`Error creating exercise: ${exerciseError.message}`)
    }

    console.log(`Created exercise: ${exercise.name} (${sets}x${reps})`)
  } catch (error) {
    console.error(`Error migrating exercise ${exerciseName}:`, error)
    throw error
  }
}

const parseExerciseName = (exerciseName) => {
  // Default values
  let sets = 3
  let reps = 10
  let cleanName = exerciseName

  // Try to parse sets and reps from the exercise name
  // Look for patterns like "3x8", "4x12", etc.
  const setRepMatch = exerciseName.match(/(\d+)x(\d+)/)
  if (setRepMatch) {
    sets = parseInt(setRepMatch[1])
    reps = parseInt(setRepMatch[2])
    // Remove the sets/reps from the name
    cleanName = exerciseName.replace(/\s*–\s*\d+x\d+/, '').trim()
  }

  return { sets, reps, cleanName }
}

// Function to check if data has already been migrated
export const checkMigrationStatus = async (clientId) => {
  try {
    const { data: plans, error } = await supabase
      .from('workout_plans')
      .select('id, name')
      .eq('client_id', clientId)

    if (error) {
      throw new Error(error.message)
    }

    return {
      hasData: plans && plans.length > 0,
      planCount: plans ? plans.length : 0,
      plans: plans || []
    }
  } catch (error) {
    console.error('Error checking migration status:', error)
    return { hasData: false, planCount: 0, plans: [] }
  }
}
