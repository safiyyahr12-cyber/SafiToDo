// Where the todos are kept.
//
// For now they are saved in this browser (localStorage), so they disappear
// if you clear the browser and every visitor has their own separate list.
// Later these same four functions will save to a Supabase database instead,
// one list per signed-in user, and the rest of the app won't need to change.

const KEY = 'todos'

function read() {
  return JSON.parse(localStorage.getItem(KEY) ?? '[]')
}

function write(todos) {
  localStorage.setItem(KEY, JSON.stringify(todos))
}

export async function listTodos() {
  return read()
}

export async function addTodo(title) {
  const todo = {
    id: crypto.randomUUID(),
    title,
    done: false,
    created_at: new Date().toISOString(),
  }
  write([...read(), todo])
  return todo
}

export async function updateTodo(id, changes) {
  write(read().map((t) => (t.id === id ? { ...t, ...changes } : t)))
}

export async function deleteTodo(id) {
  write(read().filter((t) => t.id !== id))
}
