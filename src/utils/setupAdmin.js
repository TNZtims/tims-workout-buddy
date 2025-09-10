import { supabase } from '../lib/supabase'

export const setupAdmin = async () => {
  try {
    // Check if Tim already exists
    const { data: existingTim, error: checkError } = await supabase
      .from('clients')
      .select('id')
      .eq('username', 'tim')
      .single()

    if (checkError && checkError.code !== 'PGRST116') {
      // PGRST116 is "not found" error, which is expected if Tim doesn't exist
      throw new Error(checkError.message)
    }

    if (existingTim) {
      console.log('Tim admin account already exists')
      return { success: true, message: 'Tim admin account already exists' }
    }

    // Create Tim admin account
    const { data, error } = await supabase
      .from('clients')
      .insert([
        {
          username: 'Tim',
          password_hash: 'tim123', // In production, hash this password
          is_admin: true
        }
      ])
      .select()
      .single()

    if (error) {
      throw new Error(error.message)
    }

    console.log('Tim admin account created successfully:', data)
    return { success: true, message: 'Tim admin account created successfully', data }
  } catch (error) {
    console.error('Error creating Tim admin account:', error)
    return { success: false, error: error.message }
  }
}

export const createDemoClient = async () => {
  try {
    // Check if demo client already exists
    const { data: existingClient, error: checkError } = await supabase
      .from('clients')
      .select('id')
      .eq('username', 'client1')
      .single()

    if (checkError && checkError.code !== 'PGRST116') {
      // PGRST116 is "not found" error, which is expected if client doesn't exist
      throw new Error(checkError.message)
    }

    if (existingClient) {
      console.log('Demo client already exists')
      return { success: true, message: 'Demo client already exists' }
    }

    // Create demo client account
    const { data, error } = await supabase
      .from('clients')
      .insert([
        {
          username: 'client1',
          password_hash: 'client123', // In production, hash this password
          is_admin: false
        }
      ])
      .select()
      .single()

    if (error) {
      throw new Error(error.message)
    }

    console.log('Demo client account created successfully:', data)
    return { success: true, message: 'Demo client account created successfully', data }
  } catch (error) {
    console.error('Error creating demo client account:', error)
    return { success: false, error: error.message }
  }
}
