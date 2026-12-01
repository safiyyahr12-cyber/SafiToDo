import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import Header from '../components/Header.jsx'
import TodoItem from '../components/TodoItem.jsx'
import { useUser } from '../lib/auth.jsx'
import { listTodos, addTodo, updateTodo, deleteTodo } from '../lib/todos.js'

const PRIORITY_ORDER = { High: 0, Medium: 1, Low: 2 }

function sortTodos(items) {
  return [...items].sort((a, b) => {
    const pa = PRIORITY_ORDER[a.priority] ?? 1
    const pb = PRIORITY_ORDER[b.priority] ?? 1
    if (pa !== pb) return pa - pb
    return new Date(a.created_at) - new Date(b.created_at)
  })
}

export default function TodosPage() {
  const user = useUser()
  const [todos, setTodos] = useState([])
  const [newTitle, setNewTitle] = useState('')
  const [newPriority, setNewPriority] = useState('Medium')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!user) {
      setTodos([])
      return
    }
    let active = true
    setLoading(true)
    setError('')
    listTodos()
      .then((data) => {
        if (active) setTodos(sortTodos(data))
      })
      .catch((err) => {
        if (active) setError(err.message || 'Could not load your todos.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [user?.id])

  if (user === undefined) return <main className="min-h-screen bg-slate-100" />
  if (!user) return <Navigate to="/signin" replace />

  async function handleAdd(e) {
    e.preventDefault()
    const title = newTitle.trim()
    if (!title) return
    setError('')
    try {
      const todo = await addTodo(title, newPriority)
      setTodos(sortTodos([...todos, todo]))
      setNewTitle('')
      setNewPriority('Medium')
    } catch (err) {
      setError(err.message || 'Could not add that todo.')
    }
  }

  async function handleToggle(todo) {
    setError('')
    try {
      await updateTodo(todo.id, { done: !todo.done })
      setTodos(todos.map((t) => (t.id === todo.id ? { ...t, done: !t.done } : t)))
    } catch (err) {
      setError(err.message || 'Could not update that todo.')
    }
  }

  async function handleDelete(todo) {
    setError('')
    try {
      await deleteTodo(todo.id)
      setTodos(todos.filter((t) => t.id !== todo.id))
    } catch (err) {
      setError(err.message || 'Could not delete that todo.')
    }
  }

  async function handleEdit(todo, title) {
    setError('')
    try {
      await updateTodo(todo.id, { title })
      setTodos(todos.map((t) => (t.id === todo.id ? { ...t, title } : t)))
    } catch (err) {
      setError(err.message || 'Could not change that todo.')
    }
  }

  async function handlePriorityChange(todo, priority) {
    setError('')
    try {
      await updateTodo(todo.id, { priority })
      setTodos(sortTodos(todos.map((t) => (t.id === todo.id ? { ...t, priority } : t))))
    } catch (err) {
      setError(err.message || 'Could not change that priority.')
    }
  }

  const left = todos.filter((t) => !t.done).length

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8">
      <div className="mx-auto max-w-md">
        <Header />

        <h1 className="mb-6 text-3xl font-bold text-slate-900">My Todos</h1>

        <form onSubmit={handleAdd} className="mb-4 flex gap-2">
          <input
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="What needs doing?"
            className="flex-1 rounded-lg border border-slate-300 bg-white px-4 py-2 focus:border-indigo-500 focus:outline-none"
          />
          <select
            value={newPriority}
            onChange={(e) => setNewPriority(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-700 focus:border-indigo-500 focus:outline-none"
            aria-label="Priority"
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
          <button className="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700">
            Add
          </button>
        </form>

        {error && <p className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

        {loading ? (
          <p className="rounded-lg bg-white px-4 py-8 text-center text-slate-500">Loading your todos...</p>
        ) : todos.length === 0 ? (
          <p className="rounded-lg bg-white px-4 py-8 text-center text-slate-500">
            Nothing to do yet. Add your first todo above.
          </p>
        ) : (
          <ul className="divide-y divide-slate-100 rounded-lg bg-white shadow-sm">
            {todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={handleToggle}
                onDelete={handleDelete}
                onEdit={handleEdit}
                onPriorityChange={handlePriorityChange}
              />
            ))}
          </ul>
        )}

        {!loading && todos.length > 0 && (
          <p className="mt-3 text-sm text-slate-500">
            {left} {left === 1 ? 'thing' : 'things'} left to do
          </p>
        )}
      </div>
    </main>
  )
}
