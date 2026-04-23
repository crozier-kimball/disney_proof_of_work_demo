import Anthropic from '@anthropic-ai/sdk'

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

type JarvisRequest = {
  productionName: string
  phase: string
  weekNumber: number
  totalWeeks: number
  scores: { cost: number; schedule: number; quality: number }
  period: string
  recentTrend: Array<{
    week: number
    budgetSpentToDate: number
    daysAheadBehind: number
    acceptanceRate: number | null
  }>
}

type JarvisResponse = {
  summary: string
  highlights: string[]
  pitfalls: string[]
  generatedAt: string
}

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== 'POST') {
    return new Response('Method not allowed', { status: 405 })
  }

  let body: JarvisRequest
  try {
    body = await req.json()
  } catch {
    return new Response('Invalid JSON', { status: 400 })
  }

  const { productionName, phase, weekNumber, totalWeeks, scores, period, recentTrend } = body

  const trendSummary = recentTrend
    .map(
      (p) =>
        `Week ${p.week}: budget spent ${(p.budgetSpentToDate / 1000).toFixed(0)}K, schedule ${p.daysAheadBehind >= 0 ? '+' : ''}${p.daysAheadBehind}d, quality ${p.acceptanceRate !== null ? `${(p.acceptanceRate * 100).toFixed(0)}%` : 'N/A'}`,
    )
    .join('\n')

  const prompt = `You are JARVIS, an AI production health analyst for a major film studio. Brief an executive on production status using the data below. Be direct, specific, and surface insights that aren't obvious from the numbers alone — cross-axis correlations, trajectory, staging context.

PRODUCTION: ${productionName}
PHASE: ${phase} (Week ${weekNumber} of ${totalWeeks})
VIEW: ${period}

CURRENT SCORES (0–100, higher is healthier):
- Cost health: ${scores.cost}/100
- Schedule health: ${scores.schedule}/100
- Quality health: ${scores.quality}/100

RECENT TREND (last ${recentTrend.length} weeks):
${trendSummary}

Respond ONLY with valid JSON in this exact shape:
{
  "summary": "2-3 sentence executive briefing",
  "highlights": ["up to 3 positive signals"],
  "pitfalls": ["up to 3 risk signals"]
}

Rules:
- summary must be 2-3 sentences max, executive register
- each highlight/pitfall must be one sentence
- if two axes are both stressed, call out the correlation
- reference trend direction, not just current snapshot
- no generic statements — be specific to this production's numbers`

  try {
    const message = await client.messages.create({
      model: 'claude-haiku-4-5',
      max_tokens: 512,
      messages: [{ role: 'user', content: prompt }],
    })

    const text = message.content[0].type === 'text' ? message.content[0].text : ''
    const parsed = JSON.parse(text) as JarvisResponse

    return new Response(
      JSON.stringify({ ...parsed, generatedAt: new Date().toISOString() }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      },
    )
  } catch (err) {
    console.error('JARVIS API error:', err)
    return new Response(JSON.stringify({ error: 'JARVIS unavailable' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    })
  }
}

export const config = { runtime: 'edge' }
