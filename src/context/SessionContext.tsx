import { createContext, useContext, useState, type ReactNode } from "react"
import { getRandomWords } from "../data/mock"

export interface LastSessionData {
  date: string
  level: number
  wordsKnown: number
  totalWords: number
}

interface SessionState {
  level: number
  words: string[]
  currentWordIndex: number
  knownWords: string[]
  learningWords: string[]
}

interface SessionContextType {
  session: SessionState
  lastSession: LastSessionData | null
  setLevel: (level: number) => void
  answerWord: (word: string, known: boolean) => void
  resetSession: () => void
  isComplete: boolean
}

const initialSession: SessionState = {
  level: 1,
  words: [],
  currentWordIndex: 0,
  knownWords: [],
  learningWords: [],
}

const SessionContext = createContext<SessionContextType | null>(null)

export function SessionProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<SessionState>(initialSession)
  const [lastSession, setLastSession] = useState<LastSessionData | null>(null)

  const setLevel = (level: number) => {
    const words = getRandomWords(level)
    setSession({ ...initialSession, level, words })
  }

  const answerWord = (word: string, known: boolean) => {
    setSession((prev) => {
      const knownWords = known ? [...prev.knownWords, word] : prev.knownWords
      const learningWords = known ? prev.learningWords : [...prev.learningWords, word]
      const nextIndex = prev.currentWordIndex + 1

      if (nextIndex >= prev.words.length) {
        setLastSession({
          date: new Date().toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          }),
          level: prev.level,
          wordsKnown: knownWords.length,
          totalWords: prev.words.length,
        })
      }

      return {
        ...prev,
        knownWords,
        learningWords,
        currentWordIndex: nextIndex,
      }
    })
  }

  const resetSession = () => {
    setSession(initialSession)
  }

  const isComplete = session.words.length > 0 && session.currentWordIndex >= session.words.length

  return (
    <SessionContext.Provider
      value={{ session, lastSession, setLevel, answerWord, resetSession, isComplete }}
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
