from pydantic import BaseModel, EmailStr, Field
from typing import List, Optional


class UserBase(BaseModel):
    email: EmailStr
    name: str


class UserCreate(UserBase):
    password: str = Field(..., min_length=6)


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserResponse(BaseModel):
    id: int
    email: EmailStr
    name: str

    class Config:
        orm_mode = True


class Token(BaseModel):
    access_token: str
    token_type: str
    user: UserResponse


class UploadResponse(BaseModel):
    id: int
    filename: str
    uploaded_at: str

    class Config:
        orm_mode = True


class PdfListItem(BaseModel):
    id: int
    filename: str
    uploaded_at: str

    class Config:
        orm_mode = True


class SummaryRequest(BaseModel):
    pdf_id: int
    summary_type: str


class SummaryResponse(BaseModel):
    id: int
    pdf_id: int
    summary_type: str
    content: str

    class Config:
        orm_mode = True


class FlashcardItem(BaseModel):
    question: str
    answer: str


class FlashcardRequest(BaseModel):
    pdf_id: int


class FlashcardsResponse(BaseModel):
    flashcards: List[FlashcardItem]


class MCQItem(BaseModel):
    question: str
    options: List[str]
    answer: str


class MCQRequest(BaseModel):
    pdf_id: int
    difficulty: str


class MCQResponse(BaseModel):
    mcqs: List[MCQItem]


class ImportantQuestionsRequest(BaseModel):
    pdf_id: int
    mark_type: str


class ImportantQuestionsResponse(BaseModel):
    questions: List[str]


class ChatRequest(BaseModel):
    pdf_id: int
    question: str


class ChatResponse(BaseModel):
    answer: str


class DashboardResponse(BaseModel):
    total_uploads: int
    total_summaries: int
    total_flashcards: int
    total_mcqs: int
    recent_uploads: List[PdfListItem]


class HistoryItem(BaseModel):
    id: int
    event_type: str
    note: Optional[str]
    created_at: str

    class Config:
        orm_mode = True


class HistoryResponse(BaseModel):
    history: List[HistoryItem]
