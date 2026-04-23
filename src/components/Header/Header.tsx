import type { Production } from '../../types/production'

type PeriodFilter = 'week' | 'month'

type HeaderProps = {
  productions: Production[]
  selectedProductionId: string
  selectedPeriod: PeriodFilter
  onProductionChange: (productionId: string) => void
  onPeriodChange: (period: PeriodFilter) => void
}

function Header({
  productions,
  selectedProductionId,
  selectedPeriod,
  onProductionChange,
  onPeriodChange,
}: HeaderProps) {
  return (
    <header className="rounded-xl border border-cyan-900/40 bg-slate-900/60 p-5">
      <div className="flex flex-col gap-4">
        <nav
          className="flex justify-end gap-2 text-[11px] text-cyan-400/85"
          aria-label="Project links"
        >
          <a
            href="https://www.loom.com/share/6f855061d6e3478fb451944dd6a2de8e"
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-2 hover:text-cyan-300 hover:underline"
          >
            Walkthrough
          </a>
          <span className="text-slate-600 select-none" aria-hidden="true">
            ·
          </span>
          <a
            href="https://github.com/crozier-kimball/disney_proof_of_work_demo"
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-2 hover:text-cyan-300 hover:underline"
          >
            GitHub
          </a>
        </nav>

        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-cyan-300">
              Disney Proof of Work
            </p>
            <h1 className="pt-2 text-3xl font-semibold text-slate-100">Iron Triangle</h1>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <label className="flex flex-col gap-1 text-sm text-slate-300">
              Production
              <select
                className="rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100"
                value={selectedProductionId}
                onChange={(event) => onProductionChange(event.target.value)}
              >
                {productions.map((production) => (
                  <option key={production.id} value={production.id}>
                    {production.name}
                  </option>
                ))}
              </select>
            </label>

            <fieldset className="flex flex-col gap-1 text-sm text-slate-300">
              <legend>Period</legend>
              <div className="inline-flex rounded-md border border-slate-700 bg-slate-950 p-1">
                <button
                  type="button"
                  onClick={() => onPeriodChange('week')}
                  className={`rounded px-3 py-1 ${
                    selectedPeriod === 'week'
                      ? 'bg-cyan-400 text-slate-950'
                      : 'text-slate-300'
                  }`}
                >
                  Week
                </button>
                <button
                  type="button"
                  onClick={() => onPeriodChange('month')}
                  className={`rounded px-3 py-1 ${
                    selectedPeriod === 'month'
                      ? 'bg-cyan-400 text-slate-950'
                      : 'text-slate-300'
                  }`}
                >
                  Month
                </button>
              </div>
            </fieldset>
          </div>
        </div>
      </div>
    </header>
  )
}

export type { PeriodFilter }
export default Header
