import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'

const links = [
  { to: '/app', label: 'Dashboard' },
  { to: '/app/upload', label: 'PDF Upload' },
  { to: '/app/summary', label: 'Summary' },
  { to: '/app/flashcards', label: 'Flashcards' },
  { to: '/app/mcq', label: 'MCQs' },
  { to: '/app/important', label: 'Important Questions' },
  { to: '/app/chat', label: 'Study Chat' },
  { to: '/app/profile', label: 'Profile' },
  { to: '/app/settings', label: 'Settings' },
]

export default function Sidebar() {
  return (
    <aside className="sidebar fixed inset-y-0 left-0 z-20 w-full max-w-xs border-r border-white/10 bg-slate-950/80 backdrop-blur-xl lg:static lg:w-72">
      <div className="p-6">
        <div className="mb-8 rounded-3xl border border-white/10 bg-white/5 p-5 shadow-soft">
          <div className="mb-3 text-xs uppercase tracking-[0.3em] text-sky-300/80">StudyGenie AI</div>
          <h2 className="text-2xl font-semibold text-white">Your Study Genie</h2>
          <p className="mt-3 text-sm text-slate-300">Smart learning for every student, powered by AI.</p>
        </div>
        <nav className="space-y-2">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `block rounded-3xl px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? 'bg-violet-500/20 text-white shadow-soft'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <motion.span whileHover={{ x: 6 }}>{link.label}</motion.span>
            </NavLink>
          ))}
        </nav>
      </div>
    </aside>
  )
}
