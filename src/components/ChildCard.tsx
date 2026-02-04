import { child } from "../data/mock"
import { useSession } from "../context/SessionContext"

export default function ChildCard() {
  const { lastSession } = useSession()
  const isLow = lastSession ? lastSession.wordsKnown <= 5 : false
  const barColor = isLow ? "bg-red-500" : "bg-success"
  const textColor = isLow ? "text-red-500" : "text-success"

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex items-center gap-4 mb-4">
        <div className="text-4xl">{child.avatar}</div>
        <div>
          <h3 className="text-xl font-bold text-gray-800">{child.name}</h3>
          <p className="text-sm text-gray-500">{child.grade}</p>
        </div>
      </div>

      {lastSession ? (
        <div className="bg-sky-start/50 rounded-xl p-4 space-y-2">
          <p className="text-sm font-semibold text-gray-600">Last Session</p>
          <div className="flex justify-between text-sm text-gray-500">
            <span>{lastSession.date}</span>
            <span>Level {lastSession.level}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex-1 bg-gray-200 rounded-full h-2">
              <div
                className={`${barColor} h-2 rounded-full transition-all duration-500`}
                style={{
                  width: `${(lastSession.wordsKnown / lastSession.totalWords) * 100}%`,
                }}
              />
            </div>
            <span className={`text-sm font-medium ${textColor}`}>
              {lastSession.wordsKnown}/{lastSession.totalWords}
            </span>
          </div>
        </div>
      ) : (
        <div className="bg-sky-start/50 rounded-xl p-4 text-center">
          <p className="text-sm text-gray-500">No sessions yet — start the first one!</p>
        </div>
      )}
    </div>
  )
}
