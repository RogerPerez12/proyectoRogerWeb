import { categoryColor } from '../lib/categories'
import { formatDate } from '../lib/date'
import { formatMoney } from '../lib/format'
import type { Expense } from '../types'

type Props = {
  expenses: Expense[]
  currency: string
  onDelete: (id: string) => void
}

export function ExpenseList({ expenses, currency, onDelete }: Props) {
  const groups = expenses.reduce<Record<string, Expense[]>>((acc, expense) => {
    acc[expense.date] = [...(acc[expense.date] ?? []), expense]
    return acc
  }, {})
  const dates = Object.keys(groups).sort((a, b) => b.localeCompare(a))

  return (
    <div className="card">
      <h2 className="text-sm font-semibold">Movimientos</h2>

      {dates.length === 0 ?
        <p className="py-10 text-center text-sm text-neutral-400">
          No hay gastos en este período. Agrega el primero arriba.
        </p>
      : <div className="mt-4 space-y-5">
          {dates.map((date) => {
            const dayTotal = groups[date].reduce((sum, expense) => sum + expense.amount, 0)
            return (
              <section key={date}>
                <div className="flex items-baseline justify-between border-b border-neutral-100 pb-1.5">
                  <h3 className="text-xs font-medium text-neutral-500">{formatDate(date)}</h3>
                  <span className="text-xs tabular-nums text-neutral-500">{formatMoney(dayTotal, currency)}</span>
                </div>

                <ul className="divide-y divide-neutral-100">
                  {groups[date].map((expense) => (
                    <li key={expense.id} className="group flex items-center gap-3 py-2.5">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: categoryColor(expense.category) }}
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm">{expense.note || expense.category}</p>
                        {expense.note && <p className="text-xs text-neutral-400">{expense.category}</p>}
                      </div>
                      <span className="text-sm tabular-nums">{formatMoney(expense.amount, currency)}</span>
                      <button
                        type="button"
                        aria-label={`Eliminar gasto de ${formatMoney(expense.amount, currency)}`}
                        onClick={() => onDelete(expense.id)}
                        className="rounded-lg px-2 py-1 text-xs text-neutral-400 opacity-0 transition hover:bg-red-50 hover:text-red-600 focus:opacity-100 group-hover:opacity-100"
                      >
                        Eliminar
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            )
          })}
        </div>
      }
    </div>
  )
}
