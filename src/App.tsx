import ArcReactorChart from './components/ArcReactorChart/ArcReactorChart'
import DrillDownPanel from './components/DrillDown/DrillDownPanel'
import Header from './components/Header/Header'
import JarvisPanel from './components/JarvisPanel/JarvisPanel'
import useProductionData from './hooks/useProductionData'
import useJarvis from './hooks/useJarvis'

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
  const jarvis = useJarvis(activeProduction, scores, selectedPeriod)

  if (!activeProduction || productions.length === 0 || !scores) {
    return null
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-6 py-10">
        <Header
          productions={productions}
          selectedProductionId={selectedProductionId}
          selectedPeriod={selectedPeriod}
          onProductionChange={setSelectedProductionId}
          onPeriodChange={setSelectedPeriod}
        />
        <p className="max-w-3xl text-slate-300">
          Phase 8 complete: layout and visual polish now add stronger arc-reactor
          glow language and improved large-screen structure.
        </p>
        <p className="text-sm text-cyan-200">
          Active production: {activeProduction.name} (Week{' '}
          {activeProduction.weekNumber}/{activeProduction.totalWeeks}) • Period:{' '}
          {selectedPeriod === 'week' ? 'Week' : 'Month'}
        </p>

        <div className="grid gap-4 xl:grid-cols-[1.6fr_1fr]">
          <ArcReactorChart
            scores={scores}
            activeAxis={activeAxis}
            onAxisSelect={setActiveAxis}
          />
          <JarvisPanel
            key={jarvis.summary}
            summary={jarvis.summary}
            highlights={jarvis.highlights}
            pitfalls={jarvis.pitfalls}
          />
        </div>

        <DrillDownPanel production={activeProduction} activeAxis={activeAxis} />
      </section>
    </main>
  )
}

export default App
