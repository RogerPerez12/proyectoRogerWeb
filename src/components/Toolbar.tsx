import type { Period } from '../types'

const PERIODS: { value: Period; label: string }[] = [
  { value: 'day', label: 'Diario' },
  { value: 'week', label: 'Semanal' },
  { value: 'month', label: 'Mensual' },
]

type Props = {
  period: Period
  onPeriodChange: (period: Period) => void
  label: string
  onPrev: () => void
  onNext: () => void
  onToday: () => void
  nextDisabled: boolean
}

export function Toolbar({ period, onPeriodChange, label, onPrev, onNext, onToday, nextDisabled }: Props) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="inline-flex rounded-xl border border-neutral-200 bg-white p-1">
        {PERIODS.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onPeriodChange(option.value)}
            className={`rounded-lg px-4 py-1.5 text-sm transition ${
              period === option.value ? 'bg-neutral-900 text-white' : 'text-neutral-500 hover:text-neutral-900'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          aria-label="Período anterior"
          onClick={onPrev}
          className="h-9 w-9 rounded-xl border border-neutral-200 bg-white text-neutral-500 transition hover:text-neutral-900"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={onToday}
          className="h-9 min-w-[9rem] rounded-xl border border-neutral-200 bg-white px-3 text-sm font-medium transition hover:border-neutral-900"
          title="Volver al período actual"
        >
          {label}
        </button>
        <button
          type="button"
          aria-label="Período siguiente"
          onClick={onNext}
          disabled={nextDisabled}
          className="h-9 w-9 rounded-xl border border-neutral-200 bg-white text-neutral-500 transition hover:text-neutral-900 disabled:opacity-40 disabled:hover:text-neutral-500"
        >
          ›
        </button>
      </div>
    </div>
  )
}
