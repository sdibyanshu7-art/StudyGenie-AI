import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="min-h-screen px-6 py-24 text-center text-white sm:px-10">
      <div className="mx-auto max-w-2xl rounded-[2rem] border border-white/10 bg-slate-900/80 p-12 shadow-soft backdrop-blur-xl">
        <p className="text-sm uppercase tracking-[0.3em] text-sky-300/70">Page not found</p>
        <h1 className="mt-6 text-5xl font-semibold text-white">Oops!</h1>
        <p className="mt-4 text-slate-300">The page you're looking for doesn't exist.</p>
        <Link to="/" className="mt-8 inline-flex rounded-full bg-violet-500 px-6 py-3 text-white transition hover:bg-violet-400">
          Return home
        </Link>
      </div>
    </div>
  )
}
