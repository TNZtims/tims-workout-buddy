import { supabase } from '../lib/supabase'

export const initializeApp = async () => {
  try {
    console.log('Initializing app...')
    
    // Create Tim admin account if it doesn't exist
    await createAdminAccount()
    
    // Create demo client if it doesn't exist
    await createDemoClient()
    
    console.log('App initialization complete')
  } catch (error) {
    console.error('Error initializing app:', error)
  }
}

const createAdminAccount = async () => {
  try {
    // Check if Tim already exists
    const { data: existingTim, error: checkError } = await supabase
      .from('clients')
      .select('id')
      .eq('username', 'tim')
      .single()

    if (checkError && checkError.code !== 'PGRST116') {
      throw new Error(checkError.message)
    }

    if (existingTim) {
      console.log('Tim admin account already exists')
      return
    }

    // Create Tim admin account
    const { data, error } = await supabase
      .from('clients')
      .insert([
        {
          username: 'tim',
          password_hash: 'tim123',
          is_admin: true
        }
      ])
      .select()
      .single()

    if (error) {
      throw new Error(error.message)
    }

    console.log('Tim admin account created successfully:', data)
  } catch (error) {
    console.error('Error creating Tim admin account:', error)
  }
}

const createDemoClient = async () => {
  try {
    // Check if demo client already exists
    const { data: existingClient, error: checkError } = await supabase
      .from('clients')
      .select('id')
      .eq('username', 'client1')
      .single()

    if (checkError && checkError.code !== 'PGRST116') {
      throw new Error(checkError.message)
    }

    if (existingClient) {
      console.log('Demo client already exists')
      return
    }

    // Create demo client account
    const { data, error } = await supabase
      .from('clients')
      .insert([
        {
          username: 'client1',
          password_hash: 'client123',
          is_admin: false
        }
      ])
      .select()
      .single()

    if (error) {
      throw new Error(error.message)
    }

    console.log('Demo client account created successfully:', data)
  } catch (error) {
    console.error('Error creating demo client account:', error)
  }
}
