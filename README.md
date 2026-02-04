# ReadlyMagic V1 — "First Session" Demo

An early-stage EdTech demo platform designed to help young children learn to read. The experience is intentionally simple, emotionally safe, and highly guided.

## Getting Started

```bash
cd client
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Screens / Flow

1. **Entry / Mode Select** — Choose "Continue as Parent" or "Continue as Student"
2. **Parent Dashboard** — Child card with grade, last session summary, and "Start Session" button
3. **Student Home** — Friendly greeting with a single "Start" button
4. **Level Selection** — Pick Level 1, 2, or 3
5. **Practice Session** — 10 sight words, one at a time, with "I know it" / "I'm learning" buttons
6. **Session Results** — Encouraging feedback, simple score, "Practice Again" or "Back to Home"

## Assumptions

- **No real authentication**: both Parent and Student modes are accessible without login
- **Single child profile**: the Parent dashboard shows one hardcoded child ("Emma", Kindergarten)
- **English sight words only**: 10 words per level, 3 levels, curated from common early-reader lists
- **No persistence**: session data lives in React state and resets on page refresh
- **No real backend**: all data is mocked in-memory

## What's Mocked vs Real

| Feature | Status |
|---|---|
| Parent/Student mode selection | Real (routing) |
| Child profile & last session | Mocked data |
| Sight word lists (30 words) | Mocked data |
| Practice session flow | Real (state-driven) |
| Word tracking (known/learning) | Real (in-memory) |
| Score calculation | Real (computed from session) |
| Authentication | Not implemented |
| Data persistence | Not implemented |

## What I Would Build Next (Production)

- **Authentication** — OAuth/magic-link login for parents, PIN-based access for students
- **Backend API** — REST or GraphQL API for user management, session tracking, progress storage
- **Database** — PostgreSQL for user/session data, Redis for session caching
- **Spaced repetition** — Algorithm to resurface "learning" words at optimal intervals
- **Audio support** — Text-to-speech for word pronunciation, voice recognition for reading aloud
- **Progress analytics** — Charts and trends for parents, detailed session history
- **Multiple children** — Support for families with multiple learners
- **Content management** — Admin panel for educators to manage word lists and levels
- **Accessibility** — Full WCAG compliance, screen reader support, high contrast mode
- **Mobile app** — React Native or PWA for tablet/phone use in classrooms

## Tech Stack

- **Vite** + **React 18** + **TypeScript**
- **Tailwind CSS v4** — utility-first styling
- **React Router v7** — client-side routing
- **Phosphor Icons** — icon library

## UX Guardrails

- One primary action per screen
- No menus or browsing
- No content choice for students
- No failure language or negative feedback
- Student mode does not show adult data
