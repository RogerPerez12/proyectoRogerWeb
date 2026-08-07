import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { formatMoney } from '../lib/format'

export type TrendPoint = {
  key: string
  label: string
  total: number
  current: boolean
}

type Props = {
  data: TrendPoint[]
  currency: string
  title: string
}

export function TrendChart({ data, currency, title }: Props) {
  const isEmpty = data.every((point) => point.total === 0)

  return (
    <div className="card">
      <h2 className="text-sm font-semibold">{title}</h2>

      {isEmpty ?
        <p className="flex h-[220px] items-center justify-center text-sm text-white/40">
          Aún no hay gastos en este rango.
        </p>
      : <div className="mt-4 h-[220px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
              <XAxis
                dataKey="label"
                tickLine={false}
                axisLine={false}
                tick={{ fill: 'rgba(255,255,255,0.45)', fontSize: 11 }}
                interval="preserveStartEnd"
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                width={72}
                tick={{ fill: 'rgba(255,255,255,0.45)', fontSize: 11 }}
                tickFormatter={(value: number) => formatMoney(value, currency, true)}
              />
              <Tooltip
                cursor={{ fill: 'rgba(255,255,255,0.06)' }}
                contentStyle={{
                  borderRadius: 12,
                  border: '1px solid rgba(255,255,255,0.15)',
                  background: 'rgba(18,18,28,0.95)',
                  color: '#fafafa',
                  fontSize: 12,
                }}
                labelStyle={{ color: 'rgba(255,255,255,0.6)' }}
                itemStyle={{ color: '#fafafa' }}
                formatter={(value) => [formatMoney(Number(value), currency), 'Total'] as [string, string]}
              />
              <Bar dataKey="total" radius={[6, 6, 0, 0]} maxBarSize={44}>
                {data.map((point) => (
                  <Cell
                    key={point.key}
                    fill={point.current ? '#ffffff' : 'rgba(255,255,255,0.28)'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      }
    </div>
  )
}
