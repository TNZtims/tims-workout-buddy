import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'
import { migrateWorkoutData } from '../utils/migrateWorkoutData'

export default function AdminPanel() {
  const [clients, setClients] = useState([])
  const [newClient, setNewClient] = useState({ username: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const { createClient } = useAuth()

  useEffect(() => {
    fetchClients()
  }, [])

  const fetchClients = async () => {
    try {
      const { data, error } = await supabase
        .from('clients')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Supabase error:', error)
        throw error
      }
      setClients(data || [])
    } catch (error) {
      console.error('Error fetching clients:', error)
      setMessage(`Error fetching clients: ${error.message}`)
    }
  }

  const handleCreateClient = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    const result = await createClient(newClient.username, newClient.password, false)
    
    if (result.success) {
      // Automatically migrate default plans for the new client
      try {
        setMessage('Client created successfully! Migrating default plans...')
        const migrationResult = await migrateWorkoutData(result.client.id)
        
        if (migrationResult.success) {
          setMessage('Client created successfully! Default workout plans have been added.')
        } else {
          setMessage('Client created successfully! Note: Could not migrate default plans.')
        }
      } catch (error) {
        setMessage('Client created successfully! Note: Could not migrate default plans.')
      }
      
      setNewClient({ username: '', password: '' })
      fetchClients()
    } else {
      setMessage(`Error: ${result.error}`)
    }
    
    setLoading(false)
  }

  const deleteClient = async (clientId) => {
    if (!confirm('Are you sure you want to delete this client? This will also delete all their workout data.')) {
      return
    }

    try {
      const { error } = await supabase
        .from('clients')
        .delete()
        .eq('id', clientId)

      if (error) throw error
      
      setMessage('Client deleted successfully!')
      fetchClients()
    } catch (error) {
      setMessage(`Error: ${error.message}`)
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20 p-8">
        <h2 className="text-2xl font-bold text-white mb-6">Admin Panel</h2>
        
        {/* Create New Client */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-white mb-4">Create New Client</h3>
          <form onSubmit={handleCreateClient} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Username"
                value={newClient.username}
                onChange={(e) => setNewClient({ ...newClient, username: e.target.value })}
                className="px-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={newClient.password}
                onChange={(e) => setNewClient({ ...newClient, password: e.target.value })}
                className="px-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-bold py-2 px-6 rounded-lg transition-all duration-200 disabled:opacity-50"
            >
              {loading ? 'Creating...' : 'Create Client'}
            </button>
          </form>
        </div>

        {/* Message Display */}
        {message && (
          <div className={`mb-6 p-4 rounded-lg ${
            message.includes('Error') 
              ? 'bg-red-500/20 border border-red-500/50 text-red-300' 
              : 'bg-green-500/20 border border-green-500/50 text-green-300'
          }`}>
            {message}
          </div>
        )}

        {/* Clients List */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">All Clients</h3>
          <div className="space-y-3">
            {clients.map((client) => (
              <div
                key={client.id}
                className="flex items-center justify-between bg-white/10 rounded-lg p-4"
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-3 h-3 rounded-full ${
                    client.is_admin ? 'bg-red-500' : 'bg-blue-500'
                  }`}></div>
                  <div>
                    <p className="text-white font-medium">{client.username}</p>
                    <p className="text-gray-400 text-sm">
                      {client.is_admin ? 'Admin' : 'Client'} • Created: {new Date(client.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                {!client.is_admin && (
                  <button
                    onClick={() => deleteClient(client.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm transition-colors"
                  >
                    Delete
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
