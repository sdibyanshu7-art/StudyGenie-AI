# Development Log

## AI Tools Used

- GitHub Copilot (Raptor mini preview) for project scaffolding and file generation
- Built-in VS Code workspace tools for file creation and folder structure

## AI Models Used

- Gemini-style prompt generation for backend AI call structure

## Prompts Used

- Generate complete study assistant project with React, FastAPI, Tailwind, authentication, and Gemini API integration.
- Create frontend pages, backend routes, SQLite models, and JWT auth.

## Generated Code

- Full frontend application in `frontend/src`
- FastAPI backend under `backend/app`
- Database schema in `database/schema.sql`
- Root documentation and setup instructions

## Manual Modifications

- Adjusted React router structure for protected routes
- Added Tailwind configuration and dark mode support
- Created backend database models and AI service integration

## Challenges Faced

- Integrating Google Gemini API without a stable library reference required a flexible HTTP wrapper
- Generating a premium UI from a starter Vite app while maintaining responsive layout
- Balancing feature completeness with a clean modular architecture

## Lessons Learned

- Keep authentication and AI service layers separate for maintainability
- Use Tailwind utilities and animation components to deliver a polished UI quickly
- Document environment and install steps clearly for both backend and frontend
