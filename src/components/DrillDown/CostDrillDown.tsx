import type { Production } from '../../types/production'

type CostDrillDownProps = {
  production: Production
}

const usdFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

function CostDrillDown({ production }: CostDrillDownProps) {
  return (
    <section className="rounded-xl border border-slate-700 bg-slate-950/70 p-5">
      <h3 className="text-lg font-semibold text-cyan-200">Cost Variance (%)</h3>
      <p className="pt-1 text-sm text-slate-300">
        Department budget vs actuals and committed spend.
      </p>

      <div className="mt-4 overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="text-xs uppercase tracking-wide text-slate-400">
            <tr>
              <th className="px-2 py-2">Department</th>
              <th className="px-2 py-2">Budget</th>
              <th className="px-2 py-2">Actual</th>
              <th className="px-2 py-2">Committed</th>
              <th className="px-2 py-2">Variance</th>
              <th className="px-2 py-2">Variance %</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 text-slate-200">
            {production.budget.departments.map((department) => {
              const variance = department.committed - department.budget
              const variancePct = (variance / department.budget) * 100
              const varianceClass =
                variance > 0
                  ? 'text-red-400'
                  : variance < 0
                    ? 'text-green-400'
                    : 'text-slate-200'

              return (
                <tr key={department.name}>
                  <td className="px-2 py-2">{department.name}</td>
                  <td className="px-2 py-2">{usdFormatter.format(department.budget)}</td>
                  <td className="px-2 py-2">{usdFormatter.format(department.actual)}</td>
                  <td className="px-2 py-2">{usdFormatter.format(department.committed)}</td>
                  <td className={`px-2 py-2 ${varianceClass}`}>
                    {usdFormatter.format(variance)}
                  </td>
                  <td className={`px-2 py-2 ${varianceClass}`}>
                    {variancePct > 0 ? '+' : ''}
                    {variancePct.toFixed(1)}%
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default CostDrillDown
