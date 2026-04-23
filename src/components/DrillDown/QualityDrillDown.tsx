import type { Production } from '../../types/production'

type QualityDrillDownProps = {
  production: Production
}

function QualityDrillDown({ production }: QualityDrillDownProps) {
  return (
    <section className="rounded-xl border border-slate-700 bg-slate-950/70 p-5">
      <h3 className="text-lg font-semibold text-cyan-200">Quality Index</h3>
      <p className="pt-1 text-sm text-slate-300">
        Deliverable status with revision history and acceptance trend.
      </p>

      <div className="mt-4 overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="text-xs uppercase tracking-wide text-slate-400">
            <tr>
              <th className="px-2 py-2">Deliverable</th>
              <th className="px-2 py-2">Status</th>
              <th className="px-2 py-2">Revisions</th>
              <th className="px-2 py-2">Submitted</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 text-slate-200">
            {production.quality.deliverables.slice(0, 8).map((deliverable) => (
              <tr key={deliverable.id}>
                <td className="px-2 py-2">{deliverable.name}</td>
                <td className="px-2 py-2">{deliverable.status}</td>
                <td className="px-2 py-2">{deliverable.revisionCycles}</td>
                <td className="px-2 py-2">{deliverable.submittedDate ?? 'Pending'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-5">
        <p className="text-xs uppercase tracking-wide text-slate-400">
          Weekly Acceptance Trend
        </p>
        <div className="mt-2 flex items-end gap-2">
          {production.quality.weeklyAcceptanceRate.map((rate, index) => (
            <div key={`week-${index}`} className="flex flex-col items-center gap-1">
              <div className="h-24 w-4 rounded bg-slate-800">
                <div
                  className="w-full rounded bg-cyan-400"
                  style={{ height: `${Math.max(4, rate * 100)}%` }}
                />
              </div>
              <span className="text-[10px] text-slate-400">W{index + 1}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default QualityDrillDown
