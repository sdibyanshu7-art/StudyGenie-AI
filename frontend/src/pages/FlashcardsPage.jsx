import { useEffect, useState } from 'react'
import API from '../services/api.js'

export default function FlashcardsPage() {
  const [pdfs, setPdfs] = useState([])
  const [pdfId, setPdfId] = useState('')
  const [flashcards, setFlashcards] = useState([])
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
    setFlashcards([])
    setMessage('')
    try {
      const response = await API.post('/flashcards', { pdf_id: Number(pdfId) })
      setFlashcards(response.data.flashcards)
    } catch (err) {
      setMessage(err.response?.data?.detail || 'Failed to generate flashcards')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-soft">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-sky-300/70">Flashcards</p>
            <h2 className="mt-2 text-3xl font-semibold text-white">Create learning cards instantly</h2>
          </div>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-[1.5fr_0.5fr]">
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
          <button
            onClick={generate}
            disabled={loading}
            className="rounded-3xl bg-violet-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-400 disabled:opacity-60"
          >
            {loading ? 'Generating...' : 'Generate Flashcards'}
          </button>
        </div>
        {message && <p className="mt-4 text-sm text-rose-300">{message}</p>}
      </div>
      {flashcards.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {flashcards.map((card, index) => (
            <div key={index} className="rounded-[1.75rem] border border-white/10 bg-slate-900/80 p-6 shadow-soft">
              <p className="font-semibold text-white">{card.question}</p>
              <p className="mt-4 text-slate-300">{card.answer}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
