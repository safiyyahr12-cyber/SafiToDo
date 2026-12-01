import { useNavigate } from 'react-router-dom'
import { signOut, useUser } from '../lib/auth.jsx'

export default function Header() {
  const user = useUser()
  const navigate = useNavigate()

  async function handleSignOut() {
    await signOut()
    navigate('/signin')
  }

  return (
    <header className="mb-8 flex items-center justify-between">
      <span className="text-lg font-bold text-indigo-600">My Todos</span>
      <div className="flex items-center gap-3 text-sm">
        <span className="text-slate-600">{user?.email}</span>
        <button
          onClick={handleSignOut}
          className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-slate-700 hover:bg-slate-50"
        >
          Sign out
        </button>
      </div>
    </header>
  )
}
