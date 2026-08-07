export type Expense = {
  id: string
  /** Importe en la moneda seleccionada, siempre positivo. */
  amount: number
  category: string
  note: string
  /** Fecha local en formato YYYY-MM-DD. */
  date: string
  createdAt: string
}

export type Period = 'day' | 'week' | 'month'

export type Backup = {
  version: 1
  exportedAt: string
  currency: string
  expenses: Expense[]
}
