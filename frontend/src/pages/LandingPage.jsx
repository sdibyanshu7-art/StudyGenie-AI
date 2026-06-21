import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function LandingPage() {
  return (
    <div className="relative overflow-hidden px-6 py-12 lg:px-12">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.25),_transparent_36%),radial-gradient(circle_at_70%_20%,rgba(59,130,246,0.14),transparent_28%)]" />
      <div className="relative mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <span className="inline-flex rounded-full bg-sky-500/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.32em] text-sky-300">
              AI Vibe Coding Challenge
            </span>
            <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-6xl">
              StudyGenie AI — your intelligent study companion.
            </h1>
            <p className="max-w-2xl text-xl leading-9 text-slate-300">
              Upload lecture PDFs, generate summaries, flashcards, MCQs and ask questions in a chat powered by Gemini.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link to="/signup" className="rounded-full bg-violet-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-400">
                Start studying
              </Link>
              <Link to="/login" className="rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm text-white transition hover:border-violet-400">
                Login
              </Link>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-soft backdrop-blur-3xl">
            <div className="rounded-[1.75rem] bg-gradient-to-br from-violet-600/20 via-sky-600/10 to-slate-950/80 p-8">
              <h2 className="text-2xl font-semibold text-white">Dashboard preview</h2>
              <p className="mt-4 text-slate-300">Track uploads, generate study resources, and keep a record of all AI-generated insights.</p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Uploads</p>
                  <p className="mt-4 text-3xl font-semibold text-white">12</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Flashcards</p>
                  <p className="mt-4 text-3xl font-semibold text-white">42</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
