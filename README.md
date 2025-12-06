# SDLC Nexus — Frontend

This is a minimal React + Vite + Tailwind frontend scaffold for the SDLC Nexus project. The frontend implements:

- Dashboard layout with sidebar
- Document upload UI (drag & drop, file input, fake progress)
- Chat UI (ChatGPT-like interface with typing indicator)

Notes:
- All network actions are wired to simulated/fake responses for now. Replace the fake logic with real API calls to your backend (e.g., `/api/upload`, `/api/chat`).

Quick start (Windows cmd.exe):

```cmd
cd "c:\Users\hp\Desktop\Enterprise-level\SN_FrontEnd"
npm install
npm run dev
```

Open the URL shown by Vite to view the app.

Next steps you might want me to do:
- Hook real endpoints for upload and chat
- Add authentication and persisted document list
- Add unit/e2e tests
