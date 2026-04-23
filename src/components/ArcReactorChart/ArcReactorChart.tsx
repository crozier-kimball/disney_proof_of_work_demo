import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from 'recharts'

import type { IronTriangleScores } from '../../utils/healthScores'
import { getHealthColor } from '../../utils/healthScores'

type ArcReactorChartProps = {
  scores: IronTriangleScores
}

const AXES = [
  { key: 'cost', label: 'Cost Variance (%)' },
  { key: 'schedule', label: 'Schedule Adherence' },
  { key: 'quality', label: 'Quality Index' },
] as const

function ArcReactorChart({ scores }: ArcReactorChartProps) {
  const chartData = [
    {
      axis: 'Cost Variance (%)',
      score: scores.cost,
      color: getHealthColor(scores.cost),
    },
    {
      axis: 'Schedule Adherence',
      score: scores.schedule,
      color: getHealthColor(scores.schedule),
    },
    {
      axis: 'Quality Index',
      score: scores.quality,
      color: getHealthColor(scores.quality),
    },
  ]

  return (
    <section className="rounded-xl border border-cyan-900/40 bg-slate-900/60 p-6">
      <p className="text-xs uppercase tracking-[0.2em] text-cyan-300">
        Arc Reactor Chart
      </p>
      <div className="mt-4 h-[360px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={chartData} outerRadius="72%">
            <PolarGrid stroke="#1f3b4d" />
            <PolarAngleAxis
              dataKey="axis"
              tick={{ fill: '#d4f2ff', fontSize: 14, fontWeight: 600 }}
            />
            <PolarRadiusAxis
              angle={90}
              domain={[0, 100]}
              tick={false}
              axisLine={false}
            />
            <Radar
              dataKey="score"
              stroke="#00d4ff"
              fill="#00d4ff"
              fillOpacity={0.25}
              strokeWidth={2.5}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-3 grid gap-3 md:grid-cols-3">
        {AXES.map((axis) => {
          const datum = chartData.find((entry) => entry.axis === axis.label)
          if (!datum) {
            return null
          }

          return (
            <div
              key={axis.key}
              className="rounded-md border border-slate-700 bg-slate-950/60 p-3"
            >
              <p className="text-xs uppercase tracking-wide text-slate-400">
                {axis.label}
              </p>
              <p className="pt-1 text-2xl font-semibold" style={{ color: datum.color }}>
                {datum.score}
              </p>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default ArcReactorChart
