import { useEffect, useRef, useState } from 'react'

import type { PeriodFilter } from '../components/Header/Header'
import type { Production } from '../types/production'
import type { IronTriangleScores } from '../utils/healthScores'

type JarvisResult = {
  summary: string
  highlights: string[]
  pitfalls: string[]
  loading: boolean
}

function getScoreBand(score: number): 'strong' | 'watch' | 'critical' {
  if (score >= 80) return 'strong'
  if (score >= 60) return 'watch'
  return 'critical'
}

function buildFallback(
  production: Production,
  scores: IronTriangleScores,
  period: PeriodFilter,
): Omit<JarvisResult, 'loading'> {
  const costBand = getScoreBand(scores.cost)
  const scheduleBand = getScoreBand(scores.schedule)
  const qualityBand = getScoreBand(scores.quality)
  const periodLabel = period === 'week' ? 'weekly' : 'monthly'

  const summary = `${production.name} is in ${production.phase.toLowerCase()} phase (week ${production.weekNumber} of ${production.totalWeeks}). In ${periodLabel} view, cost is ${costBand}, schedule is ${scheduleBand}, and quality is ${qualityBand}.`

  const highlights: string[] = []
  const pitfalls: string[] = []

  if (scores.cost >= 80) highlights.push('Cost profile is controlled relative to committed spend.')
  else if (scores.cost >= 60) pitfalls.push('Cost variance is trending above target and needs oversight.')
  else pitfalls.push('Cost is in critical variance territory; immediate intervention advised.')

  if (scores.schedule >= 80) highlights.push('Schedule adherence is stable against current milestone cadence.')
  else if (scores.schedule >= 60) pitfalls.push('Schedule slippage is visible and may compound downstream.')
  else pitfalls.push('Schedule risk is critical and threatens delivery confidence.')

  if (scores.quality >= 80) highlights.push('Quality index indicates strong first-pass acceptance.')
  else if (scores.quality >= 60) pitfalls.push('Quality performance is mixed; revisions are climbing.')
  else pitfalls.push('Quality index is critical and is now the leading risk signal.')

  if (highlights.length === 0) highlights.push('No strong dimensions currently; stabilization plan recommended.')
  if (pitfalls.length === 0) pitfalls.push('No immediate red flags detected in current operating window.')

  return { summary, highlights, pitfalls }
}

function useJarvis(
  production: Production | null,
  scores: IronTriangleScores | null,
  period: PeriodFilter,
): JarvisResult {
  const [result, setResult] = useState<JarvisResult>({
    summary: '',
    highlights: [],
    pitfalls: [],
    loading: true,
  })

  const abortRef = useRef<AbortController | null>(null)

  useEffect(() => {
    if (!production || !scores) {
      setResult({ summary: 'No production context available.', highlights: [], pitfalls: [], loading: false })
      return
    }

    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller

    setResult((prev) => ({ ...prev, loading: true }))

    const recentTrend = production.timeline.slice(-4).map((p) => ({
      week: p.week,
      budgetSpentToDate: p.budgetSpentToDate,
      daysAheadBehind: p.daysAheadBehind,
      acceptanceRate: p.acceptanceRate,
    }))

    fetch('/api/jarvis', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        productionName: production.name,
        phase: production.phase,
        weekNumber: production.weekNumber,
        totalWeeks: production.totalWeeks,
        scores,
        period,
        recentTrend,
      }),
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then((data) => {
        setResult({
          summary: data.summary,
          highlights: data.highlights,
          pitfalls: data.pitfalls,
          loading: false,
        })
      })
      .catch((err) => {
        if (err.name === 'AbortError') return
        console.warn('JARVIS endpoint unavailable, using fallback:', err)
        setResult({ ...buildFallback(production, scores, period), loading: false })
      })

    return () => controller.abort()
  }, [production, scores, period])

  return result
}

export type { JarvisResult }
export default useJarvis
