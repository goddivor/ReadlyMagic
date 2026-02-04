import { useNavigate } from "react-router"
import { ArrowCounterClockwise, House } from "@phosphor-icons/react"
import AppLayout from "../layouts/AppLayout"
import Button from "../components/Button"
import { useSession } from "../context/SessionContext"

export default function SessionResults() {
  const navigate = useNavigate()
  const { session, resetSession } = useSession()

  const total = session.knownWords.length + session.learningWords.length
  const known = session.knownWords.length

  const getMessage = () => {
    if (known === total) return { emoji: "🏆", title: "Perfect!", subtitle: "You knew every word!" }
    if (known >= 7) return { emoji: "🌟", title: "Amazing job!", subtitle: "You're a reading star!" }
    if (known >= 4) return { emoji: "💪", title: "Great effort!", subtitle: "You're getting stronger!" }
    return { emoji: "🌱", title: "Keep growing!", subtitle: "Every practice makes you better!" }
  }

  const { emoji, title, subtitle } = getMessage()

  const handlePracticeAgain = () => {
    resetSession()
    navigate("/student/levels")
  }

  const handleBackToParent = () => {
    resetSession()
    navigate("/")
  }

  return (
    <AppLayout>
      <div className="text-center space-y-8">
        <div className="space-y-3">
          <p className="text-6xl">{emoji}</p>
          <h1 className="text-3xl font-extrabold text-gray-800">{title}</h1>
          <p className="text-lg text-gray-500">{subtitle}</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 space-y-4">
          <div className="flex justify-around">
            <div className="text-center">
              <p className="text-3xl font-bold text-success">{known}</p>
              <p className="text-sm text-gray-500">Words I know</p>
            </div>
            <div className="w-px bg-gray-200" />
            <div className="text-center">
              <p className="text-3xl font-bold text-secondary">{session.learningWords.length}</p>
              <p className="text-sm text-gray-500">Still learning</p>
            </div>
          </div>

          <div className="w-full bg-gray-100 rounded-full h-3">
            <div
              className="bg-success h-3 rounded-full transition-all duration-700"
              style={{ width: `${(known / total) * 100}%` }}
            />
          </div>
        </div>

        <div className="space-y-3">
          <Button
            onClick={handlePracticeAgain}
            icon={<ArrowCounterClockwise size={24} weight="bold" color="white" />}
            className="w-full"
          >
            Practice Again
          </Button>

          <Button
            variant="ghost"
            size="md"
            onClick={handleBackToParent}
            icon={<House size={20} weight="duotone" color="#6b7280" />}
            className="w-full"
          >
            Back to Home
          </Button>
        </div>
      </div>
    </AppLayout>
  )
}
