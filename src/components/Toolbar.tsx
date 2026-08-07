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
      <div className="inline-flex rounded-xl border border-white/10 bg-white/[0.06] p-1 backdrop-blur-xl">
        {PERIODS.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onPeriodChange(option.value)}
            className={`rounded-lg px-4 py-1.5 text-sm transition ${
              period === option.value ? 'bg-white text-neutral-900' : 'text-white/60 hover:text-white'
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
          className="h-9 w-9 rounded-xl border border-white/10 bg-white/[0.06] text-white/60 backdrop-blur-xl transition hover:text-white"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={onToday}
          className="h-9 min-w-[9rem] rounded-xl border border-white/10 bg-white/[0.06] px-3 text-sm font-medium backdrop-blur-xl transition hover:border-white/40"
          title="Volver al período actual"
        >
          {label}
        </button>
        <button
          type="button"
          aria-label="Período siguiente"
          onClick={onNext}
          disabled={nextDisabled}
          className="h-9 w-9 rounded-xl border border-white/10 bg-white/[0.06] text-white/60 backdrop-blur-xl transition hover:text-white disabled:opacity-40 disabled:hover:text-white/60"
        >
          ›
        </button>
      </div>
    </div>
  )
}
