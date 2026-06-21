import { useEffect, useState } from 'react'
import API from '../services/api.js'

const summaryTypes = ['Short Summary', 'Detailed Summary', 'Bullet Point Summary']

export default function SummaryPage() {
  const [pdfs, setPdfs] = useState([])
  const [pdfId, setPdfId] = useState('')
  const [summaryType, setSummaryType] = useState(summaryTypes[0])
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    API.get('/dashboard')
      .then((response) => setPdfs(response.data.recent_uploads))
      .catch(() => setPdfs([]))
  }, [])

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!pdfId) {
      setMessage('Choose a PDF first.')
      return
    }
    setLoading(true)
    setResult('')
    setMessage('')
    try {
      const response = await API.post('/summary', { pdf_id: Number(pdfId), summary_type: summaryType })
      setResult(response.data.content)
    } catch (err) {
      setMessage(err.response?.data?.detail || 'Summary generation failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-soft">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-sky-300/70">Summary Generator</p>
            <h2 className="mt-2 text-3xl font-semibold text-white">Turn notes into clarity</h2>
          </div>
        </div>
        <form className="mt-8 grid gap-5 sm:grid-cols-2">
          <label className="block text-sm text-slate-200">
            PDF Source
            <select
              value={pdfId}
              onChange={(e) => setPdfId(e.target.value)}
              className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none"
            >
              <option value="">Select a PDF</option>
              {pdfs.map((pdf) => (
                <option key={pdf.id} value={pdf.id}>{pdf.filename}</option>
              ))}
            </select>
          </label>
          <label className="block text-sm text-slate-200">
            Summary Type
            <select
              value={summaryType}
              onChange={(e) => setSummaryType(e.target.value)}
              className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none"
            >
              {summaryTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </label>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={loading}
            className="rounded-3xl bg-violet-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-400 disabled:opacity-60"
          >
            {loading ? 'Generating...' : 'Generate Summary'}
          </button>
        </form>
        {message && <p className="mt-4 text-sm text-rose-300">{message}</p>}
        {result && (
          <div className="mt-8 rounded-3xl border border-white/10 bg-slate-900/80 p-6 text-slate-200">
            <h3 className="text-xl font-semibold text-white">AI Summary</h3>
            <p className="mt-4 whitespace-pre-line leading-7">{result}</p>
          </div>
        )}
      </div>
    </div>
  )
}
