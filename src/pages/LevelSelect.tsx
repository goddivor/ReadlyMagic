import { useNavigate } from "react-router"
import { Star } from "@phosphor-icons/react"
import AppLayout from "../layouts/AppLayout"
import Button from "../components/Button"
import { useSession } from "../context/SessionContext"

const levels = [
  { level: 1, label: "Level 1", color: "#6BCB77", emoji: "🌱" },
  { level: 2, label: "Level 2", color: "#FFD93D", emoji: "🌟" },
  { level: 3, label: "Level 3", color: "#FF6B9D", emoji: "🚀" },
]

export default function LevelSelect() {
  const navigate = useNavigate()
  const { setLevel } = useSession()

  const handleSelect = (level: number) => {
    setLevel(level)
    navigate("/student/practice")
  }

  return (
    <AppLayout>
      <div className="text-center space-y-8">
        <div className="space-y-2">
          <Star size={40} weight="duotone" color="#FFD93D" className="mx-auto" />
          <h1 className="text-2xl font-bold text-gray-800">Choose a Level</h1>
        </div>

        <div className="space-y-4">
          {levels.map(({ level, label, emoji }) => (
            <Button
              key={level}
              variant="secondary"
              onClick={() => handleSelect(level)}
              className="w-full"
              icon={<span className="text-2xl">{emoji}</span>}
            >
              {label}
            </Button>
          ))}
        </div>
      </div>
    </AppLayout>
  )
}
