from sqlalchemy import Column, DateTime, ForeignKey, Integer, String, Text
from sqlalchemy.orm import relationship
from datetime import datetime
from .database import Base


class User(Base):
    __tablename__ = 'users'

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, index=True, nullable=False)
    name = Column(String(255), nullable=False)
    hashed_password = Column(String(255), nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    uploads = relationship('PdfUpload', back_populates='owner')
    summaries = relationship('Summary', back_populates='user')
    flashcards = relationship('Flashcard', back_populates='user')
    mcqs = relationship('Mcq', back_populates='user')
    history = relationship('StudyHistory', back_populates='user')


class PdfUpload(Base):
    __tablename__ = 'pdf_uploads'

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey('users.id'), nullable=False)
    filename = Column(String(255), nullable=False)
    filepath = Column(String(512), nullable=False)
    extracted_text = Column(Text, nullable=False)
    uploaded_at = Column(DateTime, default=datetime.utcnow)

    owner = relationship('User', back_populates='uploads')
    summaries = relationship('Summary', back_populates='pdf')
    flashcards = relationship('Flashcard', back_populates='pdf')
    mcqs = relationship('Mcq', back_populates='pdf')


class Summary(Base):
    __tablename__ = 'summaries'

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey('users.id'), nullable=False)
    pdf_id = Column(Integer, ForeignKey('pdf_uploads.id'), nullable=True)
    summary_type = Column(String(100), nullable=False)
    content = Column(Text, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship('User', back_populates='summaries')
    pdf = relationship('PdfUpload', back_populates='summaries')


class Flashcard(Base):
    __tablename__ = 'flashcards'

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey('users.id'), nullable=False)
    pdf_id = Column(Integer, ForeignKey('pdf_uploads.id'), nullable=True)
    question = Column(Text, nullable=False)
    answer = Column(Text, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship('User', back_populates='flashcards')
    pdf = relationship('PdfUpload', back_populates='flashcards')


class Mcq(Base):
    __tablename__ = 'mcqs'

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey('users.id'), nullable=False)
    pdf_id = Column(Integer, ForeignKey('pdf_uploads.id'), nullable=True)
    difficulty = Column(String(50), nullable=False)
    question = Column(Text, nullable=False)
    options = Column(Text, nullable=False)
    answer = Column(Text, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship('User', back_populates='mcqs')
    pdf = relationship('PdfUpload', back_populates='mcqs')


class StudyHistory(Base):
    __tablename__ = 'study_history'

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey('users.id'), nullable=False)
    event_type = Column(String(100), nullable=False)
    reference_id = Column(Integer, nullable=True)
    note = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship('User', back_populates='history')
