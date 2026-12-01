import { useRef, useState } from 'react'

const PRIORITY_STYLES = {
  High: 'bg-red-100 text-red-700',
  Medium: 'bg-amber-100 text-amber-700',
  Low: 'bg-green-100 text-green-700',
}

export default function TodoItem({ todo, onToggle, onDelete, onEdit, onPriorityChange }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(todo.title)
  const editingRef = useRef(false)
  const draftRef = useRef(todo.title)

  function startEdit() {
    setDraft(todo.title)
    draftRef.current = todo.title
    editingRef.current = true
    setEditing(true)
  }

  async function save() {
    if (!editingRef.current) return
    editingRef.current = false
    setEditing(false)
    const title = draftRef.current.trim()
    if (!title || title === todo.title) {
      setDraft(todo.title)
      draftRef.current = todo.title
      return
    }
    await onEdit(todo, title)
  }

  function cancel() {
    editingRef.current = false
    setEditing(false)
    setDraft(todo.title)
    draftRef.current = todo.title
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      e.preventDefault()
      save()
    }
    if (e.key === 'Escape') cancel()
  }

  return (
    <li className="flex items-center gap-3 px-4 py-3">
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo)}
        className="size-5 accent-indigo-600"
      />
      {editing ? (
        <input
          autoFocus
          value={draft}
          onChange={(e) => {
            setDraft(e.target.value)
            draftRef.current = e.target.value
          }}
          onBlur={save}
          onKeyDown={handleKeyDown}
          className="flex-1 rounded border border-indigo-300 px-2 py-1 text-slate-800 focus:border-indigo-500 focus:outline-none"
        />
      ) : (
        <span
          onDoubleClick={startEdit}
          className={`flex-1 cursor-pointer ${todo.done ? 'text-slate-400 line-through' : 'text-slate-800'}`}
          title="Double-click to edit"
        >
          {todo.title}
        </span>
      )}
      <select
        value={todo.priority || 'Medium'}
        onChange={(e) => onPriorityChange(todo, e.target.value)}
        className={`rounded-full px-2 py-1 text-xs font-medium ${PRIORITY_STYLES[todo.priority] || PRIORITY_STYLES.Medium}`}
        aria-label={`Priority for ${todo.title}`}
      >
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>
      <button
        onClick={() => onDelete(todo)}
        className="text-sm text-slate-400 hover:text-red-600"
        aria-label={`Delete ${todo.title}`}
      >
        Delete
      </button>
    </li>
  )
}
