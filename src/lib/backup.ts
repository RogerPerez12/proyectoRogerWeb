import type { Backup, Expense } from '../types'
import { toISODate } from './date'

function download(filename: string, content: string, type: string) {
  const url = URL.createObjectURL(new Blob([content], { type }))
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

export function exportJSON(expenses: Expense[], currency: string) {
  const backup: Backup = {
    version: 1,
    exportedAt: new Date().toISOString(),
    currency,
    expenses,
  }
  download(`gastos-${toISODate(new Date())}.json`, JSON.stringify(backup, null, 2), 'application/json')
}

function escapeCSV(value: string): string {
  return `"${value.replace(/"/g, '""')}"`
}

export function exportCSV(expenses: Expense[]) {
  const rows = [
    ['fecha', 'categoria', 'nota', 'importe'],
    ...expenses.map((expense) => [expense.date, expense.category, expense.note, expense.amount.toFixed(2)]),
  ]
  const csv = rows.map((row) => row.map((cell) => escapeCSV(String(cell))).join(',')).join('\n')
  download(`gastos-${toISODate(new Date())}.csv`, csv, 'text/csv;charset=utf-8')
}

export function parseBackup(raw: string): Expense[] {
  const parsed: unknown = JSON.parse(raw)
  const list =
    Array.isArray(parsed) ? parsed
    : typeof parsed === 'object' && parsed !== null && Array.isArray((parsed as Backup).expenses) ?
      (parsed as Backup).expenses
    : null

  if (!list) throw new Error('El archivo no tiene el formato esperado.')

  return list.map((item, index) => {
    const expense = item as Partial<Expense>
    const amount = Number(expense.amount)
    if (!expense.date || !Number.isFinite(amount)) {
      throw new Error(`El gasto #${index + 1} del archivo es inválido.`)
    }
    return {
      id: expense.id ?? crypto.randomUUID(),
      amount: Math.abs(amount),
      category: expense.category ?? 'Otros',
      note: expense.note ?? '',
      date: expense.date,
      createdAt: expense.createdAt ?? new Date().toISOString(),
    }
  })
}
