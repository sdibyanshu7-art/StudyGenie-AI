import { useAuth } from '../contexts/AuthContext.jsx'

export default function ProfilePage() {
  const { user } = useAuth()

  return (
    <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-soft">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-sky-300/70">Profile</p>
          <h2 className="mt-2 text-3xl font-semibold text-white">Personal account details</h2>
        </div>
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
          <p className="text-sm text-slate-400">Name</p>
          <p className="mt-2 text-lg font-medium text-white">{user?.name}</p>
        </div>
        <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
          <p className="text-sm text-slate-400">Email</p>
          <p className="mt-2 text-lg font-medium text-white">{user?.email}</p>
        </div>
      </div>
    </div>
  )
}
