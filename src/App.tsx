import { useMemo, useState } from 'react'
import { CategoryBreakdown, type CategoryTotal } from './components/CategoryBreakdown'
import { DataMenu } from './components/DataMenu'
import { ExpenseForm } from './components/ExpenseForm'
import { ExpenseList } from './components/ExpenseList'
import { SummaryCards } from './components/SummaryCards'
import { Toolbar } from './components/Toolbar'
import { TrendChart, type TrendPoint } from './components/TrendChart'
import { exportCSV, exportJSON, parseBackup } from './lib/backup'
import {
  daysInRange,
  isInRange,
  rangeFor,
  rangeLabel,
  shift,
  shortLabel,
  toISODate,
  today,
} from './lib/date'
import { useLocalStorage } from './lib/storage'
import type { Expense, Period } from './types'

const BUCKETS: Record<Period, number> = { day: 14, week: 8, month: 12 }
const TREND_TITLE: Record<Period, string> = {
  day: 'Últimos 14 días',
  week: 'Últimas 8 semanas',
  month: 'Últimos 12 meses',
}
const PERIOD_NOUN: Record<Period, string> = { day: 'día', week: 'semana', month: 'mes' }

function sum(expenses: Expense[]): number {
  return expenses.reduce((total, expense) => total + expense.amount, 0)
}

export default function App() {
  const [expenses, setExpenses] = useLocalStorage<Expense[]>('gastos.expenses', [])
  const [currency, setCurrency] = useLocalStorage<string>('gastos.currency', 'MXN')
  const [period, setPeriod] = useState<Period>('day')
  const [anchorISO, setAnchorISO] = useState<string>(today())
  const [message, setMessage] = useState('')

  const anchor = useMemo(() => new Date(`${anchorISO}T00:00:00`), [anchorISO])
  const range = useMemo(() => rangeFor(anchor, period), [anchor, period])
  const previousRange = useMemo(() => rangeFor(shift(anchor, period, -1), period), [anchor, period])

  const visible = useMemo(
    () =>
      expenses
        .filter((expense) => isInRange(expense.date, range))
        .sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt)),
    [expenses, range],
  )

  const total = sum(visible)
  const previousTotal = sum(expenses.filter((expense) => isInRange(expense.date, previousRange)))

  const categoryTotals = useMemo<CategoryTotal[]>(() => {
    const totals = new Map<string, number>()
    for (const expense of visible) {
      totals.set(expense.category, (totals.get(expense.category) ?? 0) + expense.amount)
    }
    return [...totals.entries()]
      .map(([category, categoryTotal]) => ({ category, total: categoryTotal }))
      .sort((a, b) => b.total - a.total)
  }, [visible])

  const trend = useMemo<TrendPoint[]>(() => {
    const points: TrendPoint[] = []
    for (let offset = BUCKETS[period] - 1; offset >= 0; offset--) {
      const bucket = rangeFor(shift(anchor, period, -offset), period)
      points.push({
        key: toISODate(bucket.start),
        label: shortLabel(bucket.start, period),
        total: sum(expenses.filter((expense) => isInRange(expense.date, bucket))),
        current: offset === 0,
      })
    }
    return points
  }, [anchor, expenses, period])

  function addExpense(expense: Expense) {
    setExpenses((current) => [expense, ...current])
    setAnchorISO(expense.date)
    setMessage('')
  }

  function deleteExpense(id: string) {
    setExpenses((current) => current.filter((expense) => expense.id !== id))
  }

  async function importFile(file: File) {
    try {
      const imported = parseBackup(await file.text())
      setExpenses((current) => {
        const ids = new Set(current.map((expense) => expense.id))
        return [...current, ...imported.filter((expense) => !ids.has(expense.id))]
      })
      setMessage(`Se importaron ${imported.length} gastos.`)
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'No se pudo leer el archivo.')
    }
  }

  const label = rangeLabel(range, period)

  return (
    <div className="mx-auto min-h-screen w-full max-w-5xl px-4 py-8 sm:px-6 lg:py-12">
      <header className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">Gastos</h1>
          <p className="mt-1 text-sm text-white/50">
            Tus datos se guardan solo en este navegador. Exporta un respaldo para no perderlos.
          </p>
        </div>
        <DataMenu
          currency={currency}
          onCurrencyChange={setCurrency}
          onExportJSON={() => exportJSON(expenses, currency)}
          onExportCSV={() => exportCSV(expenses)}
          onImport={importFile}
        />
      </header>

      {message && (
        <p className="mb-4 rounded-xl border border-white/10 bg-white/[0.06] px-4 py-2 text-sm text-white/70 backdrop-blur-xl">
          {message}
        </p>
      )}

      <div className="space-y-4">
        <ExpenseForm onAdd={addExpense} defaultDate={today()} />

        <Toolbar
          period={period}
          onPeriodChange={setPeriod}
          label={label}
          onPrev={() => setAnchorISO(toISODate(shift(anchor, period, -1)))}
          onNext={() => setAnchorISO(toISODate(shift(anchor, period, 1)))}
          onToday={() => setAnchorISO(today())}
          nextDisabled={toISODate(range.end) >= today()}
        />

        <SummaryCards
          total={total}
          previousTotal={previousTotal}
          count={visible.length}
          dailyAverage={total / daysInRange(range)}
          currency={currency}
          periodLabel={PERIOD_NOUN[period]}
        />

        <div className="grid gap-4 lg:grid-cols-2">
          <TrendChart data={trend} currency={currency} title={TREND_TITLE[period]} />
          <CategoryBreakdown totals={categoryTotals} grandTotal={total} currency={currency} />
        </div>

        <ExpenseList expenses={visible} currency={currency} onDelete={deleteExpense} />
      </div>

      <footer className="mt-10 text-center text-xs text-white/40">
        Sin cuentas ni servidores · {expenses.length} gastos guardados
      </footer>
    </div>
  )
}
