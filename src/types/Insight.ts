export interface Insight {
  id: string
  userId: string
  signals: JSON
  aiOutput: JSON
  score: number
  createdAt: Date
}