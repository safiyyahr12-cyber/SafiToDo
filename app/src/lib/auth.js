/* eslint-disable no-unused-vars -- the pretend versions ignore what is typed */
// Signing in and out.
//
// These are only pretend for now: any email and password "work", nothing is
// checked or saved, and everyone is shown as the same made-up person. When
// the app is connected to Supabase, these functions will create real
// accounts and check real passwords, and the pages won't need to change.

const PRETEND_USER = { email: 'you@example.com' }

export async function signUp(email, password) {
  return PRETEND_USER
}

export async function signIn(email, password) {
  return PRETEND_USER
}

export async function signOut() {}

export function useUser() {
  return PRETEND_USER
}
