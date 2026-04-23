import ArcReactorChart from './components/ArcReactorChart/ArcReactorChart'
import productionsData from './data/productions.json'
import type { ProductionDataset } from './types/production'
import { calculateIronTriangleScores } from './utils/healthScores'

function App() {
  const dataset = productionsData as ProductionDataset
  const activeProduction = dataset.productions[0]
  if (!activeProduction) {
    return null
  }

  const scores = calculateIronTriangleScores(activeProduction)

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <section className="mx-auto flex w-full max-w-5xl flex-col gap-4 px-6 py-10">
        <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">
          Disney Proof of Work
        </p>
        <h1 className="text-4xl font-semibold">Iron Triangle</h1>
        <p className="max-w-3xl text-slate-300">
          Phase 3 complete: Arc Reactor chart is now rendering Cost, Schedule,
          and Quality scores from typed production data.
        </p>
        <p className="text-sm text-cyan-200">
          Active production: {activeProduction.name} (Week{' '}
          {activeProduction.weekNumber}/{activeProduction.totalWeeks})
        </p>
        <ArcReactorChart scores={scores} />
      </section>
    </main>
  )
}

export default App
