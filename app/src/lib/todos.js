// Where the todos are kept.
//
// These functions save and load todos in the Supabase database.
// Each todo belongs to the signed-in user, and the database rules
// make sure people can only see and change their own todos.

import { supabase } from './supabase.js'

export async function listTodos() {
  const { data, error } = await supabase
    .from('todos')
    .select('*')
    .order('created_at', { ascending: true })
  if (error) throw error
  return data ?? []
}

export async function addTodo(title, priority = 'Medium') {
  const { data, error } = await supabase
    .from('todos')
    .insert({ title, priority })
    .select()
    .single()
  if (error) throw error
  return data
}

export async function updateTodo(id, changes) {
  const { error } = await supabase.from('todos').update(changes).eq('id', id)
  if (error) throw error
}

export async function deleteTodo(id) {
  const { error } = await supabase.from('todos').delete().eq('id', id)
  if (error) throw error
}
