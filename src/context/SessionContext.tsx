import { createContext, useContext, useState, type ReactNode } from "react"

interface SessionState {
  level: number
  currentWordIndex: number
  knownWords: string[]
  learningWords: string[]
}

interface SessionContextType {
  session: SessionState
  setLevel: (level: number) => void
  markWord: (word: string, known: boolean) => void
  nextWord: () => void
  resetSession: () => void
  isComplete: boolean
}

const initialSession: SessionState = {
  level: 1,
  currentWordIndex: 0,
  knownWords: [],
  learningWords: [],
}

const SessionContext = createContext<SessionContextType | null>(null)

export function SessionProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<SessionState>(initialSession)

  const setLevel = (level: number) => {
    setSession({ ...initialSession, level })
  }

  const markWord = (word: string, known: boolean) => {
    setSession((prev) => ({
      ...prev,
      knownWords: known ? [...prev.knownWords, word] : prev.knownWords,
      learningWords: known ? prev.learningWords : [...prev.learningWords, word],
    }))
  }

  const nextWord = () => {
    setSession((prev) => ({
      ...prev,
      currentWordIndex: prev.currentWordIndex + 1,
    }))
  }

  const resetSession = () => {
    setSession(initialSession)
  }

  const isComplete = session.currentWordIndex >= 10

  return (
    <SessionContext.Provider
      value={{ session, setLevel, markWord, nextWord, resetSession, isComplete }}
    >
      {children}
    </SessionContext.Provider>
  )
}

export function useSession() {
  const context = useContext(SessionContext)
  if (!context) {
    throw new Error("useSession must be used within a SessionProvider")
  }
  return context
}
