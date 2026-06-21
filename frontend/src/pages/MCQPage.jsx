import { useEffect, useState } from 'react'
import API from '../services/api.js'

const difficulties = ['Easy', 'Medium', 'Hard']

export default function MCQPage() {
  const [pdfs, setPdfs] = useState([])
  const [pdfId, setPdfId] = useState('')
  const [difficulty, setDifficulty] = useState(difficulties[0])
  const [mcqs, setMcqs] = useState([])
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    API.get('/dashboard')
      .then((response) => setPdfs(response.data.recent_uploads))
      .catch(() => setPdfs([]))
  }, [])

  const generate = async () => {
    if (!pdfId) {
      setMessage('Choose a PDF first.')
      return
    }
    setLoading(true)
    setMessage('')
    setMcqs([])
    try {
      const response = await API.post('/mcqs', { pdf_id: Number(pdfId), difficulty })
      setMcqs(response.data.mcqs)
    } catch (err) {
      setMessage(err.response?.data?.detail || 'Failed to generate MCQs')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-soft">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-sky-300/70">MCQ Generator</p>
            <h2 className="mt-2 text-3xl font-semibold text-white">Practice with smart quiz questions</h2>
          </div>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          <select
            value={pdfId}
            onChange={(e) => setPdfId(e.target.value)}
            className="rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none"
          >
            <option value="">Select a PDF</option>
            {pdfs.map((pdf) => (
              <option key={pdf.id} value={pdf.id}>{pdf.filename}</option>
            ))}
          </select>
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none"
          >
            {difficulties.map((level) => (
              <option key={level} value={level}>{level}</option>
            ))}
          </select>
          <button
            type="button"
            onClick={generate}
            disabled={loading}
            className="rounded-3xl bg-violet-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-400 disabled:opacity-60"
          >
            {loading ? 'Generating...' : 'Generate MCQs'}
          </button>
        </div>
        {message && <p className="mt-4 text-sm text-rose-300">{message}</p>}
      </div>
      {mcqs.length > 0 && (
        <div className="grid gap-4">
          {mcqs.map((item, index) => (
            <div key={index} className="rounded-[1.75rem] border border-white/10 bg-slate-900/80 p-6 shadow-soft">
              <p className="font-semibold text-white">{item.question}</p>
              <div className="mt-4 space-y-2">
                {item.options.map((option, idx) => (
                  <div key={idx} className="rounded-2xl bg-white/5 px-4 py-3 text-slate-200">{option}</div>
                ))}
              </div>
              <p className="mt-4 text-sm text-sky-300">Answer: {item.answer}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
