import type { Production } from '../../types/production'
import type { PeriodFilter } from '../Header/Header'
import type { PeriodWindow } from '../../utils/periodMetrics'
import { averageDaysAheadBehind } from '../../utils/periodMetrics'

type ScheduleDrillDownProps = {
  production: Production
  period: PeriodFilter
  periodWindow: PeriodWindow
}

function getStatusClasses(status: 'complete' | 'delayed' | 'projected'): string {
  if (status === 'complete') return 'bg-green-500/20 text-green-300'
  if (status === 'delayed') return 'bg-red-500/20 text-red-300'
  return 'bg-amber-500/20 text-amber-300'
}

function ScheduleDrillDown({ production, periodWindow }: ScheduleDrillDownProps) {
  const averageDays = averageDaysAheadBehind(periodWindow.points)
  const daysValue = averageDays ?? production.schedule.daysAheadBehind

  return (
    <section className="rounded-xl border border-slate-700 bg-slate-950/70 p-5">
      <h3 className="text-lg font-semibold text-cyan-200">Schedule Adherence</h3>
      <p className="pt-1 text-sm text-slate-300">
        Milestone timeline with planned vs actual tracking.
      </p>
      <p className="pt-3 text-sm text-slate-300">
        {periodWindow.label} avg days ahead/behind:{' '}
        <span
          className={daysValue < 0 ? 'text-red-300' : 'text-green-300'}
        >
          {daysValue.toFixed(1)}
        </span>
      </p>

      <div className="mt-4 space-y-3">
        {production.schedule.milestones.map((milestone) => (
          <article
            key={milestone.name}
            className="rounded-md border border-slate-800 bg-slate-900/70 p-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-medium text-slate-100">{milestone.name}</p>
              <span
                className={`rounded px-2 py-1 text-xs uppercase tracking-wide ${getStatusClasses(
                  milestone.status,
                )}`}
              >
                {milestone.status}
              </span>
            </div>
            <p className="pt-2 text-sm text-slate-300">
              Planned: {milestone.planned} · Actual: {milestone.actual ?? 'Pending'}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default ScheduleDrillDown
