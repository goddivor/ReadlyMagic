import { useNavigate } from "react-router"
import { Book, GraduationCap } from "@phosphor-icons/react"
import AppLayout from "../layouts/AppLayout"
import Button from "../components/Button"

export default function EntryPage() {
  const navigate = useNavigate()

  return (
    <AppLayout>
      <div className="text-center space-y-8">
        <div className="space-y-3">
          <p className="text-5xl">&#x2728;</p>
          <h1 className="text-4xl font-extrabold text-primary">ReadlyMagic</h1>
          <p className="text-gray-500 text-lg">Making reading magical</p>
        </div>

        <div className="space-y-4">
          <Button
            onClick={() => navigate("/parent")}
            icon={<Book size={28} weight="duotone" color="white" />}
            className="w-full"
          >
            Continue as Parent
          </Button>

          <Button
            variant="secondary"
            onClick={() => navigate("/student")}
            icon={<GraduationCap size={28} weight="duotone" color="#6C63FF" />}
            className="w-full"
          >
            Continue as Student
          </Button>
        </div>
      </div>
    </AppLayout>
  )
}
