from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session
from .database import engine, Base, get_db
from .routers import auth, study
from .config import FRONTEND_URL

Base.metadata.create_all(bind=engine)

app = FastAPI(title='StudyGenie AI')

app.add_middleware(
    CORSMiddleware,
    allow_origins=[FRONTEND_URL],
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*'],
)

app.include_router(auth, prefix='', tags=['auth'])
app.include_router(study, prefix='', tags=['study'])

@app.get('/')
def root():
    return {'message': 'Welcome to StudyGenie AI backend'}
