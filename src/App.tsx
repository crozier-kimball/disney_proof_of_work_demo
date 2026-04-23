import { useMemo, useState } from 'react'

import ArcReactorChart from './components/ArcReactorChart/ArcReactorChart'
import Header, { type PeriodFilter } from './components/Header/Header'
import productionsData from './data/productions.json'
import type { ProductionDataset } from './types/production'
import { calculateIronTriangleScores } from './utils/healthScores'

function App() {
  const dataset = productionsData as ProductionDataset
  const [selectedProductionId, setSelectedProductionId] = useState(
    dataset.productions[0]?.id ?? '',
  )
  const [selectedPeriod, setSelectedPeriod] = useState<PeriodFilter>('week')

  const activeProduction = useMemo(
    () =>
      dataset.productions.find(
        (production) => production.id === selectedProductionId,
      ) ?? dataset.productions[0],
    [dataset.productions, selectedProductionId],
  )

  if (!activeProduction || dataset.productions.length === 0) {
    return null
  }

  const scores = calculateIronTriangleScores(activeProduction)

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <section className="mx-auto flex w-full max-w-5xl flex-col gap-4 px-6 py-10">
        <Header
          productions={dataset.productions}
          selectedProductionId={selectedProductionId}
          selectedPeriod={selectedPeriod}
          onProductionChange={setSelectedProductionId}
          onPeriodChange={setSelectedPeriod}
        />
        <p className="max-w-3xl text-slate-300">
          Phase 4 complete: header controls now drive production selection and
          period context for the Arc Reactor view.
        </p>
        <p className="text-sm text-cyan-200">
          Active production: {activeProduction.name} (Week{' '}
          {activeProduction.weekNumber}/{activeProduction.totalWeeks}) • Period:{' '}
          {selectedPeriod === 'week' ? 'Week' : 'Month'}
        </p>
        <ArcReactorChart scores={scores} />
      </section>
    </main>
  )
}

export default App
