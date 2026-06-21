import os
import requests
from ..config import GEMINI_API_KEY, GEMINI_MODEL

API_URL = 'https://api.openai.com/v1/chat/completions'


def create_prompt(prompt: str) -> dict:
    return {
        'model': GEMINI_MODEL,
        'messages': [
            {'role': 'system', 'content': 'You are StudyGenie AI, an academic assistant. Answer using only uploaded study material.'},
            {'role': 'user', 'content': prompt},
        ],
        'temperature': 0.3,
        'max_tokens': 800,
    }


def call_gemini(prompt: str) -> str:
    if not GEMINI_API_KEY:
        raise RuntimeError('Gemini API key is not configured')

    body = create_prompt(prompt)
    headers = {
        'Authorization': f'Bearer {GEMINI_API_KEY}',
        'Content-Type': 'application/json',
    }

    response = requests.post(API_URL, json=body, headers=headers, timeout=30)
    response.raise_for_status()
    data = response.json()
    if 'choices' in data and len(data['choices']) > 0:
        return data['choices'][0]['message']['content'].strip()
    return ''
