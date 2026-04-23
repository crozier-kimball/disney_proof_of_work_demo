import ArcReactorChart from './components/ArcReactorChart/ArcReactorChart'
import DrillDownPanel from './components/DrillDown/DrillDownPanel'
import Header from './components/Header/Header'
import useProductionData from './hooks/useProductionData'

function App() {
  const {
    productions,
    selectedProductionId,
    setSelectedProductionId,
    selectedPeriod,
    setSelectedPeriod,
    activeAxis,
    setActiveAxis,
    activeProduction,
    scores,
  } = useProductionData()

  if (!activeProduction || productions.length === 0 || !scores) {
    return null
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <section className="mx-auto flex w-full max-w-5xl flex-col gap-4 px-6 py-10">
        <Header
          productions={productions}
          selectedProductionId={selectedProductionId}
          selectedPeriod={selectedPeriod}
          onProductionChange={setSelectedProductionId}
          onPeriodChange={setSelectedPeriod}
        />
        <p className="max-w-3xl text-slate-300">
          Phase 6 complete: production, filter, score, and axis selection logic
          now lives in a dedicated hook (`useProductionData`).
        </p>
        <p className="text-sm text-cyan-200">
          Active production: {activeProduction.name} (Week{' '}
          {activeProduction.weekNumber}/{activeProduction.totalWeeks}) • Period:{' '}
          {selectedPeriod === 'week' ? 'Week' : 'Month'}
        </p>
        <ArcReactorChart
          scores={scores}
          activeAxis={activeAxis}
          onAxisSelect={setActiveAxis}
        />
        <DrillDownPanel production={activeProduction} activeAxis={activeAxis} />
      </section>
    </main>
  )
}

export default App
