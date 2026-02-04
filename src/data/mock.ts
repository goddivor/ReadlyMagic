export const sightWords: Record<number, string[]> = {
  1: [
    "the", "and", "is", "it", "to", "in", "he", "was", "for", "on",
    "she", "my", "of", "we", "me", "do", "no", "go", "so", "up",
    "at", "am", "an", "if", "or", "us", "big", "red", "run", "see",
  ],
  2: [
    "are", "but", "not", "you", "all", "can", "had", "her", "one", "our",
    "his", "how", "its", "may", "new", "now", "old", "own", "say", "too",
    "any", "day", "did", "get", "has", "him", "let", "put", "ran", "sit",
  ],
  3: [
    "said", "what", "each", "which", "their", "will", "other", "about", "many", "then",
    "them", "been", "call", "come", "could", "down", "find", "first", "from", "into",
    "long", "look", "made", "make", "more", "over", "part", "some", "time", "very",
  ],
}

export function getRandomWords(level: number, count: number = 10): string[] {
  const words = [...sightWords[level]]
  for (let i = words.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[words[i], words[j]] = [words[j], words[i]]
  }
  return words.slice(0, count)
}

export const child = {
  name: "Emma",
  avatar: "🧒",
  grade: "Kindergarten",
}

export const encouragements = [
  "You're doing amazing!",
  "Keep it up, superstar!",
  "Wonderful work!",
  "You're a reading champion!",
  "Way to go!",
  "You're on fire!",
  "Fantastic reading!",
  "So proud of you!",
]

export function getRandomEncouragement(): string {
  return encouragements[Math.floor(Math.random() * encouragements.length)]
}
