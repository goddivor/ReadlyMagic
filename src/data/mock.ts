export const sightWords: Record<number, string[]> = {
  1: ["the", "and", "is", "it", "to", "in", "he", "was", "for", "on"],
  2: ["are", "but", "not", "you", "all", "can", "had", "her", "one", "our"],
  3: ["said", "what", "each", "which", "their", "will", "other", "about", "many", "then"],
}

export const child = {
  name: "Emma",
  avatar: "🧒",
  grade: "Kindergarten",
  lastSession: {
    date: "Jan 30, 2026",
    wordsKnown: 7,
    totalWords: 10,
    level: 1,
  },
}

export const encouragements = [
  "You're doing amazing!",
  "Keep it up, superstar!",
  "Wonderful work!",
  "You're a reading champion!",
  "Way to go!",
]

export function getRandomEncouragement(): string {
  return encouragements[Math.floor(Math.random() * encouragements.length)]
}
