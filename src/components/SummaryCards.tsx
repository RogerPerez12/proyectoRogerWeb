import { formatMoney } from '../lib/format'

type Props = {
  total: number
  previousTotal: number
  count: number
  dailyAverage: number
  currency: string
  periodLabel: string
}

export function SummaryCards({ total, previousTotal, count, dailyAverage, currency, periodLabel }: Props) {
  const diff = total - previousTotal
  const percent = previousTotal > 0 ? (diff / previousTotal) * 100 : null

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <div className="card">
        <p className="text-xs text-neutral-500">Total del período</p>
        <p className="mt-1 text-2xl font-semibold tabular-nums">{formatMoney(total, currency)}</p>
      </div>

      <div className="card">
        <p className="text-xs text-neutral-500">vs. {periodLabel} anterior</p>
        <p
          className={`mt-1 text-2xl font-semibold tabular-nums ${
            diff > 0 ? 'text-red-600'
            : diff < 0 ? 'text-emerald-600'
            : ''
          }`}
        >
          {diff > 0 ? '+' : ''}
          {formatMoney(diff, currency)}
        </p>
        {percent !== null && (
          <p className="mt-1 text-xs text-neutral-400">
            {percent > 0 ? '+' : ''}
            {percent.toFixed(0)}% respecto a {formatMoney(previousTotal, currency)}
          </p>
        )}
      </div>

      <div className="card">
        <p className="text-xs text-neutral-500">Gastos registrados</p>
        <p className="mt-1 text-2xl font-semibold tabular-nums">{count}</p>
      </div>

      <div className="card">
        <p className="text-xs text-neutral-500">Promedio por día</p>
        <p className="mt-1 text-2xl font-semibold tabular-nums">{formatMoney(dailyAverage, currency)}</p>
      </div>
    </div>
  )
}
