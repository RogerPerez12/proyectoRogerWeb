import { useState, type FormEvent } from 'react'
import { CATEGORIES } from '../lib/categories'
import { today } from '../lib/date'
import type { Expense } from '../types'

type Props = {
  onAdd: (expense: Expense) => void
  defaultDate: string
}

export function ExpenseForm({ onAdd, defaultDate }: Props) {
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState<string>(CATEGORIES[0])
  const [note, setNote] = useState('')
  const [date, setDate] = useState(defaultDate)
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const value = Number(amount.replace(',', '.'))
    if (!Number.isFinite(value) || value <= 0) {
      setError('Escribe un importe mayor que cero.')
      return
    }

    onAdd({
      id: crypto.randomUUID(),
      amount: Math.round(value * 100) / 100,
      category,
      note: note.trim(),
      date,
      createdAt: new Date().toISOString(),
    })

    setAmount('')
    setNote('')
    setError('')
  }

  return (
    <form onSubmit={handleSubmit} className="card">
      <h2 className="mb-4 text-sm font-semibold">Nuevo gasto</h2>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.4fr_1fr_auto] lg:items-end">
        <div>
          <label className="label" htmlFor="amount">
            Importe
          </label>
          <input
            id="amount"
            className="field"
            inputMode="decimal"
            placeholder="0.00"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
          />
        </div>

        <div>
          <label className="label" htmlFor="category">
            Categoría
          </label>
          <select
            id="category"
            className="field"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            {CATEGORIES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="label" htmlFor="note">
            Nota <span className="font-normal">(opcional)</span>
          </label>
          <input
            id="note"
            className="field"
            placeholder="Café con el equipo"
            value={note}
            onChange={(event) => setNote(event.target.value)}
          />
        </div>

        <div>
          <label className="label" htmlFor="date">
            Fecha
          </label>
          <input
            id="date"
            type="date"
            className="field"
            max={today()}
            value={date}
            onChange={(event) => setDate(event.target.value)}
          />
        </div>

        <button
          type="submit"
          className="h-[38px] rounded-xl bg-neutral-900 px-5 text-sm font-medium text-white transition hover:bg-neutral-700"
        >
          Agregar
        </button>
      </div>

      {error && <p className="mt-3 text-xs text-red-600">{error}</p>}
    </form>
  )
}
