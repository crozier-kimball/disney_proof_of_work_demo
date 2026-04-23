function App() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <section className="mx-auto flex w-full max-w-5xl flex-col gap-4 px-6 py-10">
        <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">
          Disney Proof of Work
        </p>
        <h1 className="text-4xl font-semibold">Iron Triangle</h1>
        <p className="max-w-3xl text-slate-300">
          Phase 1 complete: React + TypeScript + Vite + Tailwind are configured.
          Next, we will wire the production data model and start building the arc
          reactor chart components.
        </p>
        <button
          type="button"
          className="w-fit rounded-md bg-cyan-400 px-4 py-2 font-medium text-slate-950"
        >
          Click me
        </button>
      </section>
    </main>
  )
}

export default App
