from fastapi import APIRouter, Depends, File, Form, HTTPException, UploadFile, status
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session
from typing import List
from pathlib import Path
import uuid

from .. import models, schemas
from ..database import get_db
from ..services.auth import decode_access_token
from ..services.pdf_utils import extract_text_from_pdf
from ..services.gemini import call_gemini
from ..services.history import log_event

router = APIRouter()
oauth2_scheme = OAuth2PasswordBearer(tokenUrl='login')


def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)):
    try:
        payload = decode_access_token(token)
        user_id = int(payload.get('sub'))
    except Exception:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail='Invalid authentication credentials')

    user = db.query(models.User).filter(models.User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='User not found')
    return user


@router.post('/upload', response_model=schemas.UploadResponse)
def upload_pdf(file: UploadFile = File(...), current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    if file.content_type != 'application/pdf':
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail='Only PDF files are accepted')

    storage_dir = Path(__file__).resolve().parents[2] / 'storage'
    storage_dir.mkdir(parents=True, exist_ok=True)
    filename = f'{uuid.uuid4()}_{file.filename}'
    filepath = storage_dir / filename
    with filepath.open('wb') as buffer:
        buffer.write(file.file.read())

    extracted_text = extract_text_from_pdf(str(filepath))
    if not extracted_text:
        raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail='Unable to extract text from PDF')

    upload = models.PdfUpload(
        user_id=current_user.id,
        filename=file.filename,
        filepath=str(filepath),
        extracted_text=extracted_text,
    )
    db.add(upload)
    db.commit()
    db.refresh(upload)
    log_event(db, current_user.id, 'pdf_upload', note=file.filename, reference_id=upload.id)
    return upload


@router.get('/dashboard', response_model=schemas.DashboardResponse)
def dashboard(current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    total_uploads = db.query(models.PdfUpload).filter(models.PdfUpload.user_id == current_user.id).count()
    total_summaries = db.query(models.Summary).filter(models.Summary.user_id == current_user.id).count()
    total_flashcards = db.query(models.Flashcard).filter(models.Flashcard.user_id == current_user.id).count()
    total_mcqs = db.query(models.Mcq).filter(models.Mcq.user_id == current_user.id).count()
    recent_uploads = db.query(models.PdfUpload).filter(models.PdfUpload.user_id == current_user.id).order_by(models.PdfUpload.uploaded_at.desc()).limit(5).all()

    return {
        'total_uploads': total_uploads,
        'total_summaries': total_summaries,
        'total_flashcards': total_flashcards,
        'total_mcqs': total_mcqs,
        'recent_uploads': recent_uploads,
    }


@router.post('/summary', response_model=schemas.SummaryResponse)
def create_summary(request: schemas.SummaryRequest, current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    pdf = db.query(models.PdfUpload).filter(models.PdfUpload.id == request.pdf_id, models.PdfUpload.user_id == current_user.id).first()
    if not pdf:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='PDF not found')

    prompt = (
        f'Generate a {request.summary_type} summary for the following study notes. Answer using only the provided text.\n\n{pdf.extracted_text}'
    )
    content = call_gemini(prompt)

    summary = models.Summary(user_id=current_user.id, pdf_id=pdf.id, summary_type=request.summary_type, content=content)
    db.add(summary)
    db.commit()
    db.refresh(summary)
    log_event(db, current_user.id, 'summary', note=request.summary_type, reference_id=summary.id)
    return summary


@router.post('/flashcards', response_model=schemas.FlashcardsResponse)
def generate_flashcards(request: schemas.FlashcardRequest, current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    pdf = db.query(models.PdfUpload).filter(models.PdfUpload.id == request.pdf_id, models.PdfUpload.user_id == current_user.id).first()
    if not pdf:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='PDF not found')

    prompt = (
        f'Create 5 flashcards with questions and answers from the following study notes. Answer only from the text.\n\n{pdf.extracted_text}'
    )
    answer = call_gemini(prompt)
    flashcards = []
    lines = [line.strip() for line in answer.split('\n') if line.strip()]
    for line in lines:
        if ':' in line:
            parts = line.split(':', 1)
            question = parts[0].strip()
            answer_text = parts[1].strip()
            flashcard = models.Flashcard(user_id=current_user.id, pdf_id=pdf.id, question=question, answer=answer_text)
            db.add(flashcard)
            flashcards.append({'question': question, 'answer': answer_text})
    db.commit()
    log_event(db, current_user.id, 'flashcards', note='Generated flashcards', reference_id=None)
    return {'flashcards': flashcards}


@router.post('/mcqs', response_model=schemas.MCQResponse)
def generate_mcqs(request: schemas.MCQRequest, current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    pdf = db.query(models.PdfUpload).filter(models.PdfUpload.id == request.pdf_id, models.PdfUpload.user_id == current_user.id).first()
    if not pdf:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='PDF not found')

    prompt = (
        f'Create 5 {request.difficulty} MCQs with four options each from the text below. Mark the correct option clearly. Use only study material.\n\n{pdf.extracted_text}'
    )
    answer = call_gemini(prompt)
    mcqs = []
    block = []
    for line in answer.split('\n'):
        clean = line.strip()
        if not clean:
            continue
        if clean[0].isdigit() and '.' in clean:
            if block:
                mcq = parse_mcq_block(block)
                if mcq:
                    mcqs.append(mcq)
                block = [clean]
            else:
                block = [clean]
        else:
            block.append(clean)
    if block:
        mcq = parse_mcq_block(block)
        if mcq:
            mcqs.append(mcq)

    for item in mcqs:
        db.add(models.Mcq(user_id=current_user.id, pdf_id=pdf.id, difficulty=request.difficulty, question=item['question'], options='||'.join(item['options']), answer=item['answer']))
    db.commit()
    log_event(db, current_user.id, 'mcqs', note=request.difficulty, reference_id=None)
    return {'mcqs': mcqs}


def parse_mcq_block(lines: List[str]):
    question = ''
    options = []
    answer = ''
    for line in lines:
        if line[0].isdigit() and '.' in line:
            question = line.split('.', 1)[1].strip()
        elif line[0].upper() in ['A', 'B', 'C', 'D'] and line[1] in ['.', ')']:
            options.append(line.split(' ', 1)[1].strip())
        elif 'answer' in line.lower():
            answer = line.split(':', 1)[1].strip() if ':' in line else line
    if question and options and answer:
        return {'question': question, 'options': options, 'answer': answer}
    return None


@router.post('/important-questions', response_model=schemas.ImportantQuestionsResponse)
def important_questions(request: schemas.ImportantQuestionsRequest, current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    pdf = db.query(models.PdfUpload).filter(models.PdfUpload.id == request.pdf_id, models.PdfUpload.user_id == current_user.id).first()
    if not pdf:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='PDF not found')

    prompt = (
        f'Generate 5 important questions suitable for {request.mark_type} marks from the study notes below. Use only the provided material.\n\n{pdf.extracted_text}'
    )
    answer = call_gemini(prompt)
    questions = [line.strip() for line in answer.split('\n') if line.strip()]
    log_event(db, current_user.id, 'important_questions', note=request.mark_type, reference_id=None)
    return {'questions': questions}


@router.post('/chat', response_model=schemas.ChatResponse)
def chat(request: schemas.ChatRequest, current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    pdf = db.query(models.PdfUpload).filter(models.PdfUpload.id == request.pdf_id, models.PdfUpload.user_id == current_user.id).first()
    if not pdf:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='PDF not found')

    prompt = (
        f'You are StudyGenie AI. Answer this question only with information from the material below. If the answer is not present, say you cannot find it.\nQuestion: {request.question}\n\nMaterial:\n{pdf.extracted_text}'
    )
    answer = call_gemini(prompt)
    log_event(db, current_user.id, 'study_chat', note=request.question, reference_id=None)
    return {'answer': answer}


@router.get('/history', response_model=schemas.HistoryResponse)
def history(current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    entries = db.query(models.StudyHistory).filter(models.StudyHistory.user_id == current_user.id).order_by(models.StudyHistory.created_at.desc()).limit(20).all()
    return {'history': entries}
