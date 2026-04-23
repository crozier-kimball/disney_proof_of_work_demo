 ---                                                                                                                                    Generate a JSON file called productions.json for a React proof-of-work app called Iron Triangle.
  The app is a production health dashboard for a fictional Disney-style studio.                                                        
  JARVIS, an AI assistant, will query this data to generate executive briefings.

  OUTPUT: Valid JSON only. No explanation, no markdown fences, just the raw JSON object.

  ---

  DATA MODEL

  Generate an array of 3 productions matching this TypeScript interface exactly:

  interface Department {
    name: string
    budget: number      // in dollars
    actual: number
    committed: number
  }

  interface Milestone {
    name: string
    planned: string        // ISO date YYYY-MM-DD
    actual: string | null  // null if not yet reached
    status: 'complete' | 'delayed' | 'on-track' | 'projected'
  }

  interface Deliverable {
    id: string
    name: string
    status: 'approved' | 'in-revision' | 'pending'
    revisionCycles: number
    submittedDate: string  // ISO date, null if pending
  }

  interface Production {
    id: string
    name: string
    phase: 'Pre-Production' | 'Production' | 'Post-Production'
    weekNumber: number
    totalWeeks: number
    budget: {
      total: number
      departments: Department[]
    }
    schedule: {
      milestones: Milestone[]
      daysAheadBehind: number  // positive = ahead, negative = behind
    }
    quality: {
      deliverables: Deliverable[]
      weeklyAcceptanceRate: number[]  // 7 values, each 0.0–1.0
    }
  }

  ---

  AXIS SCORE FORMULAS (verify your data produces these scores)

  Cost health (0–100):
    costVariancePct = (actual_total - budget_total) / budget_total * 100
    costScore = Math.max(0, 100 - (costVariancePct * 5))
    On budget = 100. 10% over = 50. 20% over = 0.

  Schedule health (0–100):
    scheduleScore = Math.max(0, 100 - (Math.abs(daysAheadBehind) / totalWeeks / 7 * 100 * 3))
    4 days behind on 14-week project ≈ 90. 10 days behind ≈ 69.

  Quality health (0–100):
    approved = deliverables where status === 'approved'
    submitted = deliverables where status !== 'pending'
    qualityScore = (approved / submitted) * 100

  ---

  THREE PRODUCTIONS — target health profiles

  1. id: "prod-asgard", name: "Project Asgard"
     Phase: Production, weekNumber: 7, totalWeeks: 14
     Story: Mid-production crisis. Cost is over budget (target costScore ~45–55),
     schedule is slipping (target scheduleScore ~65–75), quality is stable (target qualityScore ~78–85).
     The cost and schedule problems are correlated — unplanned reshoots caused both.
     Budget range: $42M–$52M total. Departments: Above-the-Line, Production, Art & Set,
     Costumes & Makeup, Visual Effects, Post-Production, Contingency.
     Include 6 milestones (3 complete, 1 delayed, 2 projected).
     Include 18 deliverables — mix of approved, in-revision, pending.
     weeklyAcceptanceRate should trend slightly downward over 7 weeks
     then stabilize (e.g., 0.84, 0.82, 0.81, 0.79, 0.80, 0.79, 0.80).

  2. id: "prod-bifrost", name: "Project Bifrost"
     Phase: Production, weekNumber: 4, totalWeeks: 12
     Story: Clean production — all three axes healthy.
     Target costScore ~88–95, scheduleScore ~90–96, qualityScore ~88–94.
     Budget range: $28M–$36M total. Same department structure.
     Include 5 milestones (2 complete, 3 projected).
     Include 14 deliverables — mostly approved, a few pending.
     weeklyAcceptanceRate should be consistently high (e.g., 0.90, 0.91, 0.89, 0.92).

  3. id: "prod-mjolnir", name: "Project Mjolnir"
     Phase: Production, weekNumber: 9, totalWeeks: 16
     Story: The interesting one. Cost is under budget (target costScore ~88–94),
     schedule is ahead (target scheduleScore ~88–94), but quality is struggling
     (target qualityScore ~55–65). Quality is the leading risk indicator —
     the team is moving fast but deliverables keep coming back for revision.
     Budget range: $58M–$72M total. Same department structure.
     Include 7 milestones (5 complete — some early, 2 projected).
     Include 22 deliverables — high in-revision count, low pending.
     weeklyAcceptanceRate should trend sharply downward over 9 weeks
     (e.g., 0.88, 0.85, 0.82, 0.76, 0.70, 0.64, 0.61).

  ---

  REALISM REQUIREMENTS

  - Department budget splits should feel real: Above-the-Line ~12–18% of total,
    Production crew & equipment ~30–40%, Art & Set ~8–12%, VFX ~10–20%
    (higher for Mjolnir), Post ~8–15%, Contingency 4–6%.
  - committed should always be >= actual (you've committed to spend at least what you've spent).
  - For completed/past milestones, actual date should be within ±5 days of planned.
  - Deliverable names should sound like real film production outputs:
    e.g., "Week 3 Director's Cut — Scene 14-22", "VFX Composite — Sequence 7A",
    "Production Design Approval — Act II Sets", "ADR Session — Lead Cast".
  - All dates should fall in 2026. Production start dates should be consistent
    with the weekNumber (e.g., week 7 of a 14-week shoot starting 2026-01-20
    puts current date around 2026-03-03).

  Output the complete JSON object. No commentary.