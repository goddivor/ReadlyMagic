import { useNavigate } from "react-router"
import { Rocket } from "@phosphor-icons/react"
import AppLayout from "../layouts/AppLayout"
import Button from "../components/Button"
import { child } from "../data/mock"

export default function StudentHome() {
  const navigate = useNavigate()

  return (
    <AppLayout>
      <div className="text-center space-y-8">
        <div className="space-y-4">
          <p className="text-6xl">&#x1F44B;</p>
          <h1 className="text-3xl font-extrabold text-gray-800">
            Hi, {child.name}!
          </h1>
          <p className="text-xl text-gray-500">Ready to read today?</p>
        </div>

        <Button
          onClick={() => navigate("/student/levels")}
          icon={<Rocket size={28} weight="duotone" color="white" />}
          className="w-full"
        >
          Start
        </Button>
      </div>
    </AppLayout>
  )
}
