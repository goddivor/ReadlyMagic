import { useEffect } from "react"
import { useNavigate } from "react-router"
import { CheckCircle, BookOpen } from "@phosphor-icons/react"
import AppLayout from "../layouts/AppLayout"
import Button from "../components/Button"
import WordCard from "../components/WordCard"
import { useSession } from "../context/SessionContext"
import { sightWords, getRandomEncouragement } from "../data/mock"

export default function PracticeSession() {
  const navigate = useNavigate()
  const { session, markWord, nextWord, isComplete } = useSession()
  const words = sightWords[session.level]
  const currentWord = words[session.currentWordIndex]

  useEffect(() => {
    if (isComplete) {
      navigate("/student/results", { replace: true })
    }
  }, [isComplete, navigate])

  if (isComplete) return null

  const handleResponse = (known: boolean) => {
    markWord(currentWord, known)
    nextWord()
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="text-center">
          <p className="text-sm font-medium text-primary">
            {getRandomEncouragement()}
          </p>
        </div>

        <WordCard
          word={currentWord}
          index={session.currentWordIndex}
          total={words.length}
        />

        <div className="space-y-3">
          <Button
            onClick={() => handleResponse(true)}
            icon={<CheckCircle size={24} weight="duotone" color="white" />}
            className="w-full bg-success hover:bg-success/90 shadow-success/30"
          >
            I know it
          </Button>

          <Button
            variant="secondary"
            onClick={() => handleResponse(false)}
            icon={<BookOpen size={24} weight="duotone" color="#6C63FF" />}
            className="w-full"
          >
            I'm learning
          </Button>
        </div>
      </div>
    </AppLayout>
  )
}
