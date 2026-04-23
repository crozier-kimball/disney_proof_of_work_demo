import { useEffect, useState } from 'react'

type JarvisPanelProps = {
  summary: string
  highlights: string[]
  pitfalls: string[]
}

function JarvisPanel({ summary, highlights, pitfalls }: JarvisPanelProps) {
  const [typedSummary, setTypedSummary] = useState('')

  useEffect(() => {
    let index = 0
    const timer = setInterval(() => {
      index += 1
      setTypedSummary(summary.slice(0, index))
      if (index >= summary.length) {
        clearInterval(timer)
      }
    }, 18)

    return () => clearInterval(timer)
  }, [summary])

  return (
    <section className="rounded-xl border border-cyan-900/40 bg-slate-900/60 p-5 font-mono">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold tracking-wide text-cyan-200">
          JARVIS_BRIEFING
        </h2>
        <span className="rounded-full border border-cyan-400/60 bg-cyan-400/15 px-3 py-1 text-[11px] uppercase tracking-[0.12em] text-cyan-200">
          JARVIS ONLINE
        </span>
      </div>

      <p className="mt-3 min-h-[72px] text-sm leading-6 tracking-wide text-slate-200">
        {typedSummary}
        <span className="ml-1 inline-block h-4 w-[2px] animate-pulse bg-cyan-300 align-middle" />
      </p>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <article className="rounded-md border border-slate-700 bg-slate-950/70 p-3">
          <p className="text-xs uppercase tracking-[0.12em] text-green-300">
            Highlights
          </p>
          <ul className="mt-2 space-y-1 text-sm tracking-wide text-slate-200">
            {highlights.map((item) => (
              <li key={item}>- {item}</li>
            ))}
          </ul>
        </article>

        <article className="rounded-md border border-slate-700 bg-slate-950/70 p-3">
          <p className="text-xs uppercase tracking-[0.12em] text-amber-300">
            Pitfalls
          </p>
          <ul className="mt-2 space-y-1 text-sm tracking-wide text-slate-200">
            {pitfalls.map((item) => (
              <li key={item}>- {item}</li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  )
}

export default JarvisPanel
