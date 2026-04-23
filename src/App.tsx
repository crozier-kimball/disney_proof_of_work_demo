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
    periodWindow,
    scores,
  } = useProductionData()
  const { loading: jarvisLoading, ...jarvis } = useJarvis(activeProduction, scores, selectedPeriod)

  if (!activeProduction || productions.length === 0 || !scores || !periodWindow) {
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
          Week/month period slicing is now wired to timeline-aware score
          calculations, JARVIS context, and drill-down summaries.
        </p>
        <p className="text-sm text-cyan-200">
          Active production: {activeProduction.name} (Week{' '}
          {activeProduction.weekNumber}/{activeProduction.totalWeeks}) • Period:{' '}
          {periodWindow.label}
        </p>

        <JarvisPanel
          key={jarvis.summary}
          summary={jarvisLoading ? 'JARVIS is analyzing production data...' : jarvis.summary}
          highlights={jarvisLoading ? [] : jarvis.highlights}
          pitfalls={jarvisLoading ? [] : jarvis.pitfalls}
        />
        <ArcReactorChart
          scores={scores}
          activeAxis={activeAxis}
          onAxisSelect={setActiveAxis}
        />

        <DrillDownPanel
          production={activeProduction}
          activeAxis={activeAxis}
          period={selectedPeriod}
          periodWindow={periodWindow}
        />
      </section>
    </main>
  )
}

export default App
