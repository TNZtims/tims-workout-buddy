import { createContext, useContext, useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

const AuthContext = createContext({})

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if user is already logged in
    checkUser()
  }, [])

  const checkUser = async () => {
    try {
      // Check if user is stored in localStorage
      const storedUser = localStorage.getItem('workout-user')
      if (storedUser) {
        const userData = JSON.parse(storedUser)
        setUser(userData)
      }
    } catch (error) {
      console.error('Error checking user:', error)
    } finally {
      setLoading(false)
    }
  }

  const signIn = async (username, password) => {
    try {
      setLoading(true)
      
      // Get client data from Supabase
      const { data: clientData, error: clientError } = await supabase
        .from('clients')
        .select('*')
        .eq('username', username)
        .single()

      if (clientError) {
        console.error('Supabase error:', clientError)
        if (clientError.code === 'PGRST116') {
          // User not found
          throw new Error('Invalid username or password')
        }
        throw new Error('Invalid username or password')
      }

      if (!clientData) {
        throw new Error('Invalid username or password')
      }

      // For now, we'll use a simple password check
      // In production, you'd want to use proper password hashing
      if (clientData.password_hash !== password) {
        throw new Error('Invalid username or password')
      }

      // Store user in localStorage and state
      localStorage.setItem('workout-user', JSON.stringify(clientData))
      setUser(clientData)
      return { success: true, user: clientData }
    } catch (error) {
      console.error('Sign in error:', error)
      return { success: false, error: error.message }
    } finally {
      setLoading(false)
    }
  }

  const signOut = () => {
    localStorage.removeItem('workout-user')
    setUser(null)
  }

  const createClient = async (username, password, isAdmin = false) => {
    try {
      // Check if username already exists
      const { data: existingClient } = await supabase
        .from('clients')
        .select('id')
        .eq('username', username)
        .single()

      if (existingClient) {
        throw new Error('Username already exists')
      }

      // Create new client
      const { data, error } = await supabase
        .from('clients')
        .insert([
          {
            username,
            password_hash: password, // In production, hash this password
            is_admin: isAdmin
          }
        ])
        .select()
        .single()

      if (error) {
        throw new Error(error.message)
      }

      return { success: true, client: data }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  const value = {
    user,
    loading,
    signIn,
    signOut,
    createClient,
    isAdmin: user?.is_admin || false
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
