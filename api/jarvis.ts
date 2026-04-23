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
        `Week ${p.week}: budget spent ${(p.budgetSpentToDate / 1000).toFixed(0)}K, days vs plan ${p.daysAheadBehind >= 0 ? '+' : ''}${p.daysAheadBehind}d, quality ${p.acceptanceRate !== null ? `${(p.acceptanceRate * 100).toFixed(0)}%` : 'N/A'}`,
    )
    .join('\n')

  const weekProgress = Math.round((weekNumber / totalWeeks) * 100)
  const stageContext =
    weekProgress < 25 ? 'early-stage — issues now are cheap to fix'
    : weekProgress < 50 ? 'first half — patterns are setting, watch for compounding'
    : weekProgress < 75 ? 'mid-production — problems here are expensive and hard to reverse'
    : 'late-stage — any red flag now is a delivery threat'

  const prompt = `You are JARVIS, an AI production health analyst for a major film studio. Brief an executive on production status. Be direct, specific, and surface insights not visible from the numbers alone.

PRODUCTION: ${productionName}
PHASE: ${phase} (Week ${weekNumber} of ${totalWeeks} — ${weekProgress}% complete, ${stageContext})
VIEW: ${period}

CURRENT SCORES (0–100, higher is healthier; pillars: Cost, Timeline, Quality):
- Cost: ${scores.cost}/100
- Timeline: ${scores.schedule}/100
- Quality: ${scores.quality}/100

RECENT TREND (last ${recentTrend.length} weeks):
${trendSummary}

SCORING GUIDE:
- 80–100: healthy, no action needed
- 60–79: watch zone, trending toward risk
- 0–59: critical, requires immediate intervention

CORRELATION RULES (apply these when relevant):
- Cost < 60 AND Timeline < 60: likely correlated pressure — reshoot, scope creep, or crew overrun driving both
- Ahead on timeline (positive days-ahead buffer) AND Quality < 60: rushing signal — speed is costing quality, first-pass rate is suffering
- Cost < 60 AND ahead on timeline: overspend not explained by delays — dig into department variance
- All three > 80: clean production — call out what's working and why it matters at this stage
- Any axis declining 3+ weeks in a row: trajectory is the story, not the current number
- Late-stage (>75% complete) with any axis < 60: delivery confidence is now at risk, escalate language accordingly

OUTPUT FORMAT — respond ONLY with valid JSON:
{
  "summary": "2-3 sentence executive briefing",
  "highlights": ["up to 3 positive signals"],
  "pitfalls": ["up to 3 risk signals"]
}

Rules:
- summary: 2-3 sentences max, executive register, name the production
- each highlight/pitfall: one sentence, specific to this production's numbers
- apply correlation rules where they fit — don't mention them if they don't apply
- reference trend direction when the last 2+ weeks show a clear pattern
- never state a score without interpreting what it means for this production`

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
