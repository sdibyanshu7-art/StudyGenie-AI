import { useEffect, useState } from 'react'
import API from '../services/api.js'
import { motion } from 'framer-motion'

export default function DashboardPage() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    API.get('/dashboard')
      .then((response) => {
        setStats(response.data)
      })
      .catch((err) => setError(err.response?.data?.detail || 'Unable to load dashboard'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return <div className="rounded-3xl bg-slate-900/90 p-8 text-white shadow-soft">Loading dashboard...</div>
  }

  if (error) {
    return <div className="rounded-3xl bg-rose-950/90 p-8 text-rose-200 shadow-soft">{error}</div>
  }

  return (
    <div className="space-y-6">
      <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-soft backdrop-blur-xl">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-sky-300/70">Dashboard</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">Study analytics</h2>
          </div>
          <p className="max-w-xl text-slate-300">Track your recent uploads and AI-generated resources in one place.</p>
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {[
          { label: 'Uploads', value: stats.total_uploads },
          { label: 'Summaries', value: stats.total_summaries },
          { label: 'Flashcards', value: stats.total_flashcards },
          { label: 'MCQs', value: stats.total_mcqs },
        ].map((card) => (
          <motion.div
            key={card.label}
            whileHover={{ y: -4 }}
            className="rounded-[1.75rem] border border-white/10 bg-slate-900/80 p-6 shadow-soft"
          >
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">{card.label}</p>
            <p className="mt-4 text-4xl font-semibold text-white">{card.value}</p>
          </motion.div>
        ))}
      </div>
      <div className="rounded-[1.75rem] border border-white/10 bg-slate-900/80 p-6 shadow-soft">
        <h3 className="text-xl font-semibold text-white">Recent uploads</h3>
        <div className="mt-4 space-y-3">
          {stats.recent_uploads.length ? (
            stats.recent_uploads.map((upload) => (
              <div key={upload.id} className="rounded-3xl border border-white/10 bg-slate-950/80 p-4 text-slate-200">
                <p className="font-medium text-white">{upload.filename}</p>
                <p className="mt-1 text-sm text-slate-400">Uploaded on {new Date(upload.uploaded_at).toLocaleDateString()}</p>
              </div>
            ))
          ) : (
            <p className="text-slate-400">No uploads yet. Start by uploading your first PDF.</p>
          )}
        </div>
      </div>
    </div>
  )
}
