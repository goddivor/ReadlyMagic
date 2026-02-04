interface WordCardProps {
  word: string
  index: number
  total: number
}

export default function WordCard({ word, index, total }: WordCardProps) {
  return (
    <div className="bg-white rounded-3xl shadow-xl p-8 text-center animate-fade-in">
      <p className="text-sm text-gray-400 mb-2">
        {index + 1} of {total}
      </p>
      <div className="py-8">
        <p className="text-6xl font-bold text-primary tracking-wide">{word}</p>
      </div>
      <div className="w-full bg-gray-100 rounded-full h-2 mt-4">
        <div
          className="bg-primary h-2 rounded-full transition-all duration-500"
          style={{ width: `${((index + 1) / total) * 100}%` }}
        />
      </div>
    </div>
  )
}
