import { useEffect, useState } from 'react'
import API from '../services/api.js'

const markTypes = ['2 Mark Questions', '5 Mark Questions', '10 Mark Questions']

export default function ImportantPage() {
  const [pdfs, setPdfs] = useState([])
  const [pdfId, setPdfId] = useState('')
  const [markType, setMarkType] = useState(markTypes[0])
  const [questions, setQuestions] = useState([])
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
    setQuestions([])
    setMessage('')
    try {
      const response = await API.post('/important-questions', { pdf_id: Number(pdfId), mark_type: markType })
      setQuestions(response.data.questions)
    } catch (err) {
      setMessage(err.response?.data?.detail || 'Failed to generate questions')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-soft">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-sky-300/70">Important Questions</p>
            <h2 className="mt-2 text-3xl font-semibold text-white">Generate targeted exam questions</h2>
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
            value={markType}
            onChange={(e) => setMarkType(e.target.value)}
            className="rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none"
          >
            {markTypes.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
          <button
            onClick={generate}
            disabled={loading}
            className="rounded-3xl bg-violet-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-400 disabled:opacity-60"
          >
            {loading ? 'Generating...' : 'Generate Questions'}
          </button>
        </div>
        {message && <p className="mt-4 text-sm text-rose-300">{message}</p>}
      </div>
      {questions.length > 0 && (
        <div className="space-y-4">
          {questions.map((question, index) => (
            <div key={index} className="rounded-[1.75rem] border border-white/10 bg-slate-900/80 p-6 shadow-soft">
              <p className="text-slate-200">{question}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
