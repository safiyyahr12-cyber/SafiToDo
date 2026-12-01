// The box the sign-in and create-account pages sit in.
export default function AuthCard({ title, children }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <div className="w-full max-w-sm rounded-xl bg-white p-8 shadow-sm">
        <p className="mb-1 text-center text-sm font-semibold text-indigo-600">My Todos</p>
        <h1 className="mb-6 text-center text-2xl font-bold text-slate-900">{title}</h1>
        {children}
        <p className="mt-6 rounded-lg bg-amber-50 px-3 py-2 text-center text-xs text-amber-800">
          Practice mode: accounts aren't connected yet, so any email and password work.
        </p>
      </div>
    </main>
  )
}
