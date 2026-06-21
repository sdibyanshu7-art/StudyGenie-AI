from dotenv import load_dotenv
from pathlib import Path
import os

load_dotenv(dotenv_path=Path(__file__).resolve().parents[1] / '.env')

SECRET_KEY = os.getenv('SECRET_KEY', 'change-me-for-prod')
ACCESS_TOKEN_EXPIRE_MINUTES = int(os.getenv('ACCESS_TOKEN_EXPIRE_MINUTES', '120'))
GEMINI_API_KEY = os.getenv('GEMINI_API_KEY', '')
GEMINI_MODEL = os.getenv('GEMINI_MODEL', 'gemini-1.5')
DATABASE_URL = os.getenv('DATABASE_URL', 'sqlite:///./storage/studygenie.db')
FRONTEND_URL = os.getenv('FRONTEND_URL', 'http://localhost:5173')
