// Signing in and out.
//
// These functions talk to Supabase so people can create real accounts,
// sign in with their email and password, and sign out. The AuthProvider
// keeps track of who is signed in, and useUser() lets pages read that.

import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from './supabase.js'

const AuthContext = createContext(undefined)

function message(error) {
  if (!error) return 'Something went wrong. Please try again.'
  const text = error.message || ''
  if (text.includes('Invalid login credentials')) return 'That email or password is not right.'
  if (text.includes('User already registered')) return 'An account with this email already exists. Try signing in.'
  if (text.includes('Password should be at least')) return 'Your password needs to be at least 6 characters.'
  if (text.toLowerCase().includes('email rate limit')) {
    return 'Too many emails were sent. In Supabase, turn off "Confirm email" for now and try again.'
  }
  if (text.toLowerCase().includes('confirm')) {
    return 'Please check your email to confirm your account, or turn off "Confirm email" in Supabase for now.'
  }
  return text
}

export async function signUp(email, password) {
  const { data, error } = await supabase.auth.signUp({ email, password })
  if (error) throw new Error(message(error))
  if (data.user && !data.session) {
    throw new Error('Please check your email to confirm your account, or turn off "Confirm email" in Supabase for now.')
  }
  return data.user
}

export async function signIn(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw new Error(message(error))
  return data.user
}

export async function signOut() {
  const { error } = await supabase.auth.signOut()
  if (error) throw new Error(message(error))
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(undefined) // undefined = still checking

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null)
    })
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })
    return () => subscription.unsubscribe()
  }, [])

  return <AuthContext.Provider value={user}>{children}</AuthContext.Provider>
}

export function useUser() {
  return useContext(AuthContext)
}
