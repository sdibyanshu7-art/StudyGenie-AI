# StudyGenie AI

StudyGenie AI is a premium AI-powered study assistant built for the university AI Vibe Coding Challenge. It helps students learn from PDFs and notes by generating summaries, flashcards, MCQs, important questions, and a chat assistant that answers questions from uploaded study material.

## Features

- Authentication: Signup, login, logout, JWT session management
- Dashboard with study statistics, recent uploads, and study history
- PDF upload and text extraction
- AI summary generation: short, detailed, bullet-point
- Flashcard generation from notes
- MCQ generation with easy, medium, hard difficulty
- Important question generation for 2-, 5-, and 10-mark questions
- AI study chat that answers only from uploaded study material
- Study history tracking for uploads and generated content
- Dark/light theme with responsive UI
- Modern glassmorphism dashboard with gradients and animations

## Tech Stack

- Frontend: React, Vite, Tailwind CSS, React Router, Framer Motion
- Backend: FastAPI, Python, SQLite
- AI: Google Gemini API

## Installation

### Backend

```bash
cd StudyGenie-AI/backend
python -m venv venv
# Windows
venv\Scripts\activate
# macOS / Linux
# source venv/bin/activate
pip install -r ../requirements.txt
```

Create a `.env` file in `backend/` with:

```env
SECRET_KEY=super-secret-key
ACCESS_TOKEN_EXPIRE_MINUTES=120
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-1.5
DATABASE_URL=sqlite:///./storage/studygenie.db
FRONTEND_URL=http://localhost:5173
```

Start the backend:

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend

```bash
cd StudyGenie-AI/frontend
npm install
npm run dev
```

Open the app at `http://localhost:5173`.

## Usage

1. Signup for a new account.
2. Login and navigate to the dashboard.
3. Upload PDF lecture notes or study guides.
4. Generate summaries, flashcards, MCQs, and important questions.
5. Use the study chat to ask questions based on uploaded material.
6. Track your study history, progress, and recent uploads.

## Future Improvements

- Add real RAG retrieval from indexed PDF chunks
- Support document search and semantic highlights
- Add speech-to-text and text-to-speech study mode
- Expand analytics with progress charts and study streaks
- Add multi-document comparison and note merging

## Screenshots

Screenshots are available in the `screenshots/` folder.
