import { useNavigate } from "react-router"
import { Play } from "@phosphor-icons/react"
import AppLayout from "../layouts/AppLayout"
import Button from "../components/Button"
import ChildCard from "../components/ChildCard"

export default function ParentDashboard() {
  const navigate = useNavigate()

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="text-center space-y-1">
          <p className="text-3xl">&#x1F3E0;</p>
          <h1 className="text-2xl font-bold text-gray-800">Parent Dashboard</h1>
          <p className="text-gray-500">Welcome back!</p>
        </div>

        <ChildCard />

        <Button
          onClick={() => navigate("/student/levels")}
          icon={<Play size={24} weight="fill" color="white" />}
          className="w-full"
        >
          Start Session
        </Button>
      </div>
    </AppLayout>
  )
}
