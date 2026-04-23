import type { Production, TimelinePoint } from '../types/production'

export type PeriodView = 'week' | 'month'

export type PeriodWindow = {
  label: string
  points: TimelinePoint[]
  monthNumber?: number
}

export function getPeriodWindow(
  production: Production,
  period: PeriodView,
): PeriodWindow {
  const timeline = [...production.timeline].sort((a, b) => a.week - b.week)

  if (timeline.length === 0) {
    return {
      label: period === 'week' ? `Week ${production.weekNumber}` : 'Month 1',
      points: [],
      monthNumber: period === 'month' ? 1 : undefined,
    }
  }

  if (period === 'week') {
    const point =
      timeline.find((entry) => entry.week === production.weekNumber) ??
      [...timeline].reverse().find((entry) => entry.week <= production.weekNumber) ??
      timeline[timeline.length - 1]

    return {
      label: `Week ${point.week}`,
      points: [point],
    }
  }

  const monthNumber = Math.max(1, Math.ceil(production.weekNumber / 4))
  const startWeek = (monthNumber - 1) * 4 + 1
  const endWeek = startWeek + 3
  const points = timeline.filter(
    (entry) => entry.week >= startWeek && entry.week <= endWeek,
  )

  return {
    label: `Month ${monthNumber} (Weeks ${startWeek}-${endWeek})`,
    points,
    monthNumber,
  }
}

export function averageAcceptanceRate(points: TimelinePoint[]): number | null {
  const withRate = points.filter((point) => point.acceptanceRate !== null)
  if (withRate.length === 0) {
    return null
  }

  const sum = withRate.reduce(
    (total, point) => total + (point.acceptanceRate ?? 0),
    0,
  )

  return sum / withRate.length
}

export function averageDaysAheadBehind(points: TimelinePoint[]): number | null {
  if (points.length === 0) {
    return null
  }

  const sum = points.reduce((total, point) => total + point.daysAheadBehind, 0)
  return sum / points.length
}
