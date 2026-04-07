export interface FinancialEvent {
  id: string
  userId: string
  amount: number
  type: "expense" | "income" | "saving"
  category: string
  timestamp: Date

  note?: string
  emotionTag?: "stress" | "impulse" | "planned" | "neutral"
  isPlanned: boolean
}