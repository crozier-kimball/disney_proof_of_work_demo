import type { Production } from '../types/production'

export type IronTriangleScores = {
  cost: number
  schedule: number
  quality: number
}

function clampScore(score: number): number {
  return Math.max(0, Math.min(100, score))
}

function roundScore(score: number): number {
  return Math.round(score * 10) / 10
}

export function getHealthColor(score: number): string {
  if (score >= 80) {
    return '#00ff88'
  }
  if (score >= 60) {
    return '#ffaa00'
  }
  return '#ff4444'
}

export function calculateIronTriangleScores(
  production: Production,
): IronTriangleScores {
  const totalBudget = production.budget.total
  const projectedTotal = production.budget.departments.reduce(
    (sum, department) => sum + department.committed,
    0,
  )
  const variancePercent = ((projectedTotal - totalBudget) / totalBudget) * 100
  const cost = clampScore(100 - variancePercent * 5)

  const totalProjectDays = production.totalWeeks * 7
  const daysBehind = Math.max(0, -production.schedule.daysAheadBehind)
  const schedulePenalty = (daysBehind / totalProjectDays) * 100
  const schedule = clampScore(100 - schedulePenalty)

  const submittedDeliverables = production.quality.deliverables.filter(
    (deliverable) => deliverable.submittedDate !== null,
  )
  const approvedDeliverables = submittedDeliverables.filter(
    (deliverable) => deliverable.status === 'approved',
  )
  const quality =
    submittedDeliverables.length === 0
      ? 100
      : (approvedDeliverables.length / submittedDeliverables.length) * 100

  return {
    cost: roundScore(cost),
    schedule: roundScore(schedule),
    quality: roundScore(quality),
  }
}
