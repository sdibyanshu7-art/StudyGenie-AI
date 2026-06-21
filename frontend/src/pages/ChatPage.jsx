import { useEffect, useState } from 'react'
import API from '../services/api.js'

export default function ChatPage() {
  const [pdfs, setPdfs] = useState([])
  const [pdfId, setPdfId] = useState('')
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    API.get('/dashboard')
      .then((response) => setPdfs(response.data.recent_uploads))
      .catch(() => setPdfs([]))
  }, [])

  const askQuestion = async () => {
    if (!pdfId || !question.trim()) {
      setMessage('Select a PDF and enter a question.')
      return
    }
    setLoading(true)
    setMessage('')
    setAnswer('')
    try {
      const response = await API.post('/chat', { pdf_id: Number(pdfId), question: question.trim() })
      setAnswer(response.data.answer)
    } catch (err) {
      setMessage(err.response?.data?.detail || 'Chat query failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-soft">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-sky-300/70">Study Chat</p>
            <h2 className="mt-2 text-3xl font-semibold text-white">Ask questions from your notes</h2>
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
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask a question from your notes"
            className="rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none"
          />
          <button
            onClick={askQuestion}
            disabled={loading}
            className="rounded-3xl bg-violet-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-400 disabled:opacity-60"
          >
            {loading ? 'Asking...' : 'Ask'}
          </button>
        </div>
        {message && <p className="mt-4 text-sm text-rose-300">{message}</p>}
      </div>
      {answer && (
        <div className="rounded-[1.75rem] border border-white/10 bg-slate-900/80 p-6 shadow-soft">
          <h3 className="text-xl font-semibold text-white">AI Answer</h3>
          <p className="mt-4 whitespace-pre-line text-slate-200">{answer}</p>
        </div>
      )}
    </div>
  )
}
