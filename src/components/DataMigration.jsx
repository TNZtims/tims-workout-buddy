import { useState } from 'react'
import { migrateWorkoutData, checkMigrationStatus } from '../utils/migrateWorkoutData'
import { useAuth } from '../contexts/AuthContext'

export default function DataMigration() {
  const { user } = useAuth()
  const [migrationStatus, setMigrationStatus] = useState(null)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const checkStatus = async () => {
    try {
      setLoading(true)
      const status = await checkMigrationStatus(user.id)
      setMigrationStatus(status)
    } catch (error) {
      setMessage(`Error checking status: ${error.message}`)
    } finally {
      setLoading(false)
    }
  }

  const runMigration = async () => {
    try {
      setLoading(true)
      setMessage('')
      
      const result = await migrateWorkoutData(user.id)
      
      if (result.success) {
        setMessage('Migration completed successfully!')
        // Refresh status
        await checkStatus()
      } else {
        setMessage(`Migration failed: ${result.error}`)
      }
    } catch (error) {
      setMessage(`Migration error: ${error.message}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20 p-8">
        <h2 className="text-2xl font-bold text-white mb-6">Data Migration</h2>
        
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">Migration Status</h3>
            <button
              onClick={checkStatus}
              disabled={loading}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors disabled:opacity-50"
            >
              {loading ? 'Checking...' : 'Check Status'}
            </button>
            
            {migrationStatus && (
              <div className="mt-4 p-4 bg-white/10 rounded-lg">
                <p className="text-white">
                  <strong>Status:</strong> {migrationStatus.hasData ? 'Data migrated' : 'No data found'}
                </p>
                <p className="text-gray-300">
                  <strong>Plans:</strong> {migrationStatus.planCount}
                </p>
                {migrationStatus.plans.length > 0 && (
                  <div className="mt-2">
                    <p className="text-gray-300 font-semibold">Existing Plans:</p>
                    <ul className="list-disc list-inside text-gray-400 ml-4">
                      {migrationStatus.plans.map(plan => (
                        <li key={plan.id}>{plan.name}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>

          <div>
            <h3 className="text-xl font-semibold text-white mb-4">Migrate Workout Data</h3>
            <p className="text-gray-300 mb-4">
              This will migrate your existing workout plans from the static data to the database.
              This includes all 3-day, 5-day, and 6-day plans with their exercises, sets, and reps.
            </p>
            
            <button
              onClick={runMigration}
              disabled={loading || (migrationStatus && migrationStatus.hasData)}
              className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Migrating...' : 'Migrate Data'}
            </button>
            
            {migrationStatus && migrationStatus.hasData && (
              <p className="text-yellow-400 text-sm mt-2">
                Data already migrated. Migration button disabled.
              </p>
            )}
          </div>

          {message && (
            <div className={`p-4 rounded-lg ${
              message.includes('successfully') 
                ? 'bg-green-500/20 border border-green-500/50 text-green-300' 
                : 'bg-red-500/20 border border-red-500/50 text-red-300'
            }`}>
              {message}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
