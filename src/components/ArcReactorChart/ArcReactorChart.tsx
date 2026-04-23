import { useState } from 'react'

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
  const [motionEnabled, setMotionEnabled] = useState(true)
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
    <section className="rounded-xl border border-cyan-900/40 bg-slate-900/60 p-6 shadow-[0_0_40px_rgba(0,212,255,0.08)]">
      <div className="flex items-start justify-between gap-4">
        <p className="pt-2 text-xs uppercase tracking-[0.2em] text-cyan-300">
          Arc Reactor Chart
        </p>
        <div className="flex flex-col items-end gap-2">
          <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-slate-300">
            <input
              type="checkbox"
              checked={motionEnabled}
              onChange={(event) => setMotionEnabled(event.target.checked)}
              className="accent-cyan-400"
            />
            Animations
          </label>
        </div>
      </div>

      <div
        className={`arc-reactor-shell relative mx-auto mt-6 h-[420px] max-w-[560px] ${
          motionEnabled ? 'arc-anim-sync' : 'arc-anim-off'
        }`}
      >
        <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center">
          {/* Circumscribes radar triangle: diameter ~88% of min(shell width, height) so ring clears outer triangle + stroke */}
          <div className="arc-reactor-backpulse aspect-square w-[min(22rem,calc(min(100cqw,100cqh)*0.68))] max-w-[95%] rounded-full border border-cyan-400/35" />
          <div className="arc-reactor-core absolute h-6 w-6 rounded-full bg-cyan-300/80 shadow-[0_0_20px_rgba(0,212,255,0.85)]" />
        </div>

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
          <RadarChart data={chartData} outerRadius="67%" cx="50%" cy="50%">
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
              className="arc-reactor-triangle-outline"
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
