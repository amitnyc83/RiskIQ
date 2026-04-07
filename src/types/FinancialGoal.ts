export interface FinancialGoal {
  id: string
  userId: string
  name: string
  targetAmount: number
  currentAmount: number
  deadline?: Date
}