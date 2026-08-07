import { categoryColor } from '../lib/categories'
import { formatMoney } from '../lib/format'

export type CategoryTotal = {
  category: string
  total: number
}

type Props = {
  totals: CategoryTotal[]
  grandTotal: number
  currency: string
}

export function CategoryBreakdown({ totals, grandTotal, currency }: Props) {
  return (
    <div className="card">
      <h2 className="text-sm font-semibold">Por categoría</h2>

      {totals.length === 0 ?
        <p className="flex h-[220px] items-center justify-center text-sm text-neutral-400">Sin gastos.</p>
      : <ul className="mt-4 space-y-3">
          {totals.map(({ category, total }) => {
            const share = grandTotal > 0 ? (total / grandTotal) * 100 : 0
            return (
              <li key={category}>
                <div className="flex items-baseline justify-between text-sm">
                  <span className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: categoryColor(category) }}
                    />
                    {category}
                  </span>
                  <span className="tabular-nums">
                    {formatMoney(total, currency)}
                    <span className="ml-2 text-xs text-neutral-400">{share.toFixed(0)}%</span>
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-neutral-100">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${share}%`, backgroundColor: categoryColor(category) }}
                  />
                </div>
              </li>
            )
          })}
        </ul>
      }
    </div>
  )
}
