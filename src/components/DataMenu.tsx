import { useRef, type ChangeEvent } from 'react'
import { CURRENCIES } from '../lib/format'

type Props = {
  currency: string
  onCurrencyChange: (currency: string) => void
  onExportJSON: () => void
  onExportCSV: () => void
  onImport: (file: File) => void
}

export function DataMenu({ currency, onCurrencyChange, onExportJSON, onExportCSV, onImport }: Props) {
  const inputRef = useRef<HTMLInputElement>(null)

  function handleFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (file) onImport(file)
    event.target.value = ''
  }

  const buttonClass =
    'rounded-xl border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-600 transition hover:border-neutral-900 hover:text-neutral-900'

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <select
        aria-label="Moneda"
        value={currency}
        onChange={(event) => onCurrencyChange(event.target.value)}
        className={buttonClass}
      >
        {CURRENCIES.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>

      <button type="button" className={buttonClass} onClick={onExportJSON}>
        Exportar JSON
      </button>
      <button type="button" className={buttonClass} onClick={onExportCSV}>
        Exportar CSV
      </button>
      <button type="button" className={buttonClass} onClick={() => inputRef.current?.click()}>
        Importar
      </button>
      <input ref={inputRef} type="file" accept="application/json" className="hidden" onChange={handleFile} />
    </div>
  )
}
