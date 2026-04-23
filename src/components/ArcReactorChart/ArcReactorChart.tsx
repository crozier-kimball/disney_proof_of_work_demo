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

type DrillDownAxis = 'cost' | 'schedule' | 'quality'

type ArcReactorChartProps = {
  scores: IronTriangleScores
  activeAxis: DrillDownAxis
  onAxisSelect: (axis: DrillDownAxis) => void
}

const AXES: Array<{
  key: DrillDownAxis
  label: string
  positionClass: string
}> = [
  {
    key: 'cost',
    label: 'Cost Variance (%)',
    positionClass: 'left-1/2 top-0 -translate-x-1/2 -translate-y-1/2',
  },
  {
    key: 'schedule',
    label: 'Schedule Adherence',
    positionClass: 'right-0 top-[58%] translate-x-1/3 -translate-y-1/2',
  },
  {
    key: 'quality',
    label: 'Quality Index',
    positionClass: 'left-0 top-[58%] -translate-x-1/3 -translate-y-1/2',
  },
] as const

function ArcReactorChart({
  scores,
  activeAxis,
  onAxisSelect,
}: ArcReactorChartProps) {
  const chartData = [
    {
      key: 'cost',
      axis: 'Cost Variance (%)',
      score: scores.cost,
      color: getHealthColor(scores.cost),
    },
    {
      key: 'schedule',
      axis: 'Schedule Adherence',
      score: scores.schedule,
      color: getHealthColor(scores.schedule),
    },
    {
      key: 'quality',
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
      <div className="relative mx-auto mt-8 h-[420px] max-w-[560px]">
        {AXES.map((axis) => {
          const datum = chartData.find((entry) => entry.key === axis.key)
          if (!datum) return null

          return (
            <button
              key={axis.key}
              type="button"
              onClick={() => onAxisSelect(axis.key)}
              className={`absolute z-10 w-[176px] rounded-md border p-2 text-left transition ${
                axis.positionClass
              } ${
                activeAxis === axis.key
                  ? 'border-cyan-300 bg-cyan-300/15 shadow-[0_0_20px_rgba(0,212,255,0.25)]'
                  : 'border-slate-700 bg-slate-950/80 hover:border-cyan-500/70'
              }`}
            >
              <p className="text-[11px] uppercase tracking-wide text-slate-300">
                {axis.label}
              </p>
              <p className="pt-1 text-xl font-semibold" style={{ color: datum.color }}>
                {datum.score}
              </p>
            </button>
          )
        })}

        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={chartData} outerRadius="67%">
            <PolarGrid stroke="#1f3b4d" />
            <PolarAngleAxis dataKey="axis" tick={false} />
            <PolarRadiusAxis
              angle={90}
              domain={[0, 100]}
              tick={false}
              axisLine={false}
            />
            <Radar
              dataKey={() => 100}
              stroke="#00d4ff"
              fillOpacity={0}
              strokeWidth={2}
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
    </section>
  )
}

export type { DrillDownAxis }
export default ArcReactorChart
