import { useTheme } from '../contexts/ThemeContext.jsx'

export default function SettingsPage() {
  const { theme, setTheme } = useTheme()

  return (
    <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-soft">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-sky-300/70">Settings</p>
          <h2 className="mt-2 text-3xl font-semibold text-white">Customize your study experience</h2>
        </div>
      </div>
      <div className="mt-8 space-y-6">
        <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
          <h3 className="text-lg font-semibold text-white">Theme mode</h3>
          <div className="mt-4 flex flex-wrap gap-3">
            {['dark', 'light'].map((mode) => (
              <button
                key={mode}
                onClick={() => setTheme(mode)}
                className={`rounded-full px-5 py-3 text-sm font-semibold transition ${
                  theme === mode
                    ? 'bg-violet-500 text-white'
                    : 'bg-white/5 text-slate-200 hover:bg-white/10'
                }`}
              >
                {mode.charAt(0).toUpperCase() + mode.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
