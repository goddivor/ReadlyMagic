import { BrowserRouter, Routes, Route } from "react-router"
import { SessionProvider } from "./context/SessionContext"
import EntryPage from "./pages/EntryPage"
import ParentDashboard from "./pages/ParentDashboard"
import StudentHome from "./pages/StudentHome"
import LevelSelect from "./pages/LevelSelect"
import PracticeSession from "./pages/PracticeSession"
import SessionResults from "./pages/SessionResults"

export default function App() {
  return (
    <BrowserRouter>
      <SessionProvider>
        <Routes>
          <Route path="/" element={<EntryPage />} />
          <Route path="/parent" element={<ParentDashboard />} />
          <Route path="/student" element={<StudentHome />} />
          <Route path="/student/levels" element={<LevelSelect />} />
          <Route path="/student/practice" element={<PracticeSession />} />
          <Route path="/student/results" element={<SessionResults />} />
        </Routes>
      </SessionProvider>
    </BrowserRouter>
  )
}
