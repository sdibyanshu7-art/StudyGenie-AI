from PyPDF2 import PdfReader
from pathlib import Path


def extract_text_from_pdf(filepath: str) -> str:
    text = []
    reader = PdfReader(Path(filepath))
    for page in reader.pages:
        try:
            page_text = page.extract_text() or ''
        except Exception:
            page_text = ''
        if page_text:
            text.append(page_text)
    return '\n'.join(text).strip()
