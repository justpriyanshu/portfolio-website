import type { Panel } from '../content'

const MONO = 'ca-mono'
const LABEL = `${MONO} text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--ca-ink)]/60 sm:text-xs`

function Frame({ title, children, className = '' }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`flex h-full w-full flex-col p-4 sm:p-6 ${className}`}>
      <p className={LABEL}>{title}</p>
      <div className="mt-3 flex min-h-0 flex-1 flex-col justify-center">{children}</div>
    </div>
  )
}

function Terminal() {
  return (
    <div className={`${MONO} flex h-full w-full flex-col bg-[var(--ca-ink)] p-4 text-[11px] leading-relaxed text-white/90 sm:p-6 sm:text-sm lg:max-xl:p-4 lg:max-xl:text-xs`}>
      <div className="mb-3 flex gap-1.5">
        <span className="h-3 w-3 rounded-full bg-[var(--ca-magenta)]" />
        <span className="h-3 w-3 rounded-full bg-[var(--ca-yellow)]" />
        <span className="h-3 w-3 rounded-full bg-[var(--ca-green)]" />
      </div>
      <p><span className="text-[var(--ca-yellow)]">$</span> reposcout ask "how are webhook signatures verified?"</p>
      <p className="mt-2 text-white/75">Incoming webhooks are checked in <span className="text-[var(--ca-cyan)]">verify_signature</span>: an HMAC-SHA256 of the raw body, compared in constant time [1]. Bad signatures get a 401 [2].</p>
      <p className="mt-2 text-white/60">[1] src/reposcout/github.py:47-52</p>
      <p className="text-white/60">[2] src/reposcout/server.py:198-231</p>
      <p className="mt-3"><span className="text-[var(--ca-yellow)]">$</span> reposcout review --git main</p>
      <p className="mt-1"><span className="bg-[var(--ca-magenta)] px-1 text-[var(--ca-ink)]">MAJOR</span> src/billing.py:67 Discount can exceed price</p>
      <p className="mt-auto pt-3 text-[var(--ca-green)]">recall@5 0.55 → 0.80</p>
    </div>
  )
}

function Pipeline() {
  const routes = [
    { label: 'Resale', score: '80–100', color: 'var(--ca-green)' },
    { label: 'Refurbish', score: '40–79', color: 'var(--ca-yellow)' },
    { label: 'Recycle', score: '0–39', color: 'var(--ca-magenta)' },
  ]
  return (
    <Frame title="returns → second life">
      <div className="flex flex-col items-center gap-3">
        <div className={`${MONO} border-2 border-[var(--ca-ink)] bg-white px-4 py-2 text-xs font-bold uppercase tracking-widest sm:text-sm`}>📦 returned item</div>
        <span className="h-5 w-0.5 bg-[var(--ca-ink)]" />
        <div className="w-full max-w-xs border-2 border-[var(--ca-ink)] bg-[var(--ca-cyan)] p-3">
          <p className={`${MONO} text-xs font-bold uppercase tracking-widest`}>Rekognition · multi-angle</p>
          <div className="mt-2 h-3 w-full bg-white">
            <div className="h-full w-[72%] bg-[var(--ca-blue)]" />
          </div>
          <p className={`${MONO} mt-1 text-right text-xs font-bold`}>condition 72 / 100</p>
        </div>
        <span className="h-5 w-0.5 bg-[var(--ca-ink)]" />
        <div className="grid w-full grid-cols-3 gap-2">
          {routes.map((r) => (
            <div key={r.label} className="border-2 border-[var(--ca-ink)] p-2 text-center" style={{ backgroundColor: r.color }}>
              <p className="text-sm font-semibold sm:text-base">{r.label}</p>
              <p className={`${MONO} text-[10px] font-bold`}>{r.score}</p>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  )
}

function RagTable() {
  const rows = [
    ['100K', 'Dense', '0.606', '30 ms'],
    ['100K', 'Hybrid + rerank', '0.715', '191 ms'],
    ['500K', 'Dense', '0.576', '26 ms'],
    ['500K', 'Hybrid + rerank', '0.671', '168 ms'],
  ]
  return (
    <Frame title="MS MARCO · MRR@10 · p95">
      <table className={`${MONO} w-full text-left text-xs sm:text-sm`}>
        <thead>
          <tr className="border-b-2 border-[var(--ca-ink)]">
            {['Corpus', 'Mode', 'MRR@10', 'p95'].map((h) => <th key={h} className="pb-2 font-bold uppercase tracking-wider">{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className={`border-b border-[var(--ca-ink)]/15 ${r[1] !== 'Dense' ? 'bg-[var(--ca-yellow)]/60 font-bold' : ''}`}>
              {r.map((c, j) => <td key={j} className="py-2 pr-2">{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="ca-hand mt-4 text-xl sm:text-2xl">dense → hybrid → rerank, +0.11 MRR ✨</p>
    </Frame>
  )
}

function FraudTable() {
  const rows: [string, number][] = [
    ['Blending (LR)', 0.003],
    ['LightGBM', 0],
    ['Stacking (LR)', -0.001],
    ['XGBoost', -0.017],
    ['Soft voting', -0.091],
    ['Random forest', -0.101],
    ['Decision tree', -0.166],
  ]
  const max = 0.17
  return (
    <Frame title="IEEE-CIS · PR-AUC vs LightGBM">
      <div className="flex flex-col gap-2">
        {rows.map(([name, d]) => (
          <div key={name} className="grid grid-cols-[5.75rem_1fr_3rem] items-center gap-2 sm:grid-cols-[9rem_1fr_4rem]">
            <span className={`${MONO} truncate text-[10px] font-bold uppercase sm:text-xs`}>{name}</span>
            <div className="relative h-4 bg-white">
              <span className="absolute inset-y-0 left-[94%] w-0.5 bg-[var(--ca-ink)]" />
              <div
                className="absolute inset-y-0"
                style={d >= 0
                  ? { left: '94%', width: `${Math.max(1.5, (d / max) * 94)}%`, background: 'var(--ca-green)' }
                  : { right: '6%', width: `${(-d / max) * 94}%`, background: 'var(--ca-ink)' }}
              />
            </div>
            <span className={`${MONO} text-right text-[11px] font-bold sm:text-xs`}>{d > 0 ? '+' : ''}{d.toFixed(3)}</span>
          </div>
        ))}
      </div>
      <p className="ca-hand mt-4 text-xl sm:text-2xl">ensembles win by… 0.003 😅</p>
    </Frame>
  )
}

/** Deterministic GARCH-ish path so the drawing never changes between renders. */
function volSeries(n: number) {
  let s = 7
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647) - 0.5
  const out: number[] = []
  let v = 1
  for (let i = 0; i < n; i++) {
    const shock = i === 34 ? 3.2 : rnd() * 0.9
    v = 0.12 + 0.82 * v + 0.1 * shock * shock
    out.push(v)
  }
  return out
}

function VolCurve() {
  const hist = volSeries(60)
  const last = hist[hist.length - 1]
  const lr = 0.12 / (1 - 0.82 - 0.1)
  const fc = Array.from({ length: 25 }, (_, k) => lr + (last - lr) * Math.pow(0.92, k + 1))
  const all = [...hist, ...fc]
  const max = Math.max(...all) * 1.1
  const W = 300, H = 150
  const pt = (v: number, i: number) => `${((i / (all.length - 1)) * W).toFixed(1)},${(H - (v / max) * H).toFixed(1)}`
  const histPath = hist.map((v, i) => pt(v, i)).join(' ')
  const fcPath = [last, ...fc].map((v, i) => pt(v, i + hist.length - 1)).join(' ')
  const lrY = H - (lr / max) * H
  return (
    <Frame title="GARCH(1,1) · conditional vol + forecast">
      <svg viewBox={`0 0 ${W} ${H + 10}`} className="w-full" aria-hidden="true">
        <line x1="0" x2={W} y1={lrY} y2={lrY} stroke="var(--ca-ink)" strokeDasharray="4 4" strokeWidth="1" opacity="0.5" />
        <polyline points={histPath} fill="none" stroke="var(--ca-ink)" strokeWidth="2.5" strokeLinejoin="round" />
        <polyline points={fcPath} fill="none" stroke="var(--ca-magenta)" strokeWidth="3" strokeDasharray="6 4" strokeLinejoin="round" />
        <circle cx={(hist.length - 1) / (all.length - 1) * W} cy={H - (last / max) * H} r="4" fill="var(--ca-yellow)" stroke="var(--ca-ink)" strokeWidth="2" />
      </svg>
      <div className={`${MONO} mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-bold uppercase sm:text-xs`}>
        <span>— fitted σ</span>
        <span className="text-[var(--ca-magenta)]">- - forecast</span>
        <span className="opacity-60">- - long-run σ</span>
      </div>
      <p className="ca-hand mt-3 text-xl sm:text-2xl">shocks fade, vol mean-reverts 📉</p>
    </Frame>
  )
}

function OrderBook() {
  const asks: [number, number][] = [[101.4, 320], [101.3, 180], [101.2, 410], [101.1, 120]]
  const bids: [number, number][] = [[100.9, 260], [100.8, 450], [100.7, 150], [100.6, 300]]
  const max = 450
  const row = (p: number, q: number, side: 'ask' | 'bid') => (
    <div key={`${side}${p}`} className={`${MONO} relative grid grid-cols-2 px-2 py-0.5 text-xs tall:py-1 font-bold sm:text-sm`}>
      <span
        className="absolute inset-y-0 right-0"
        style={{ width: `${(q / max) * 100}%`, background: side === 'ask' ? 'var(--ca-pink-soft)' : 'var(--ca-mint)' }}
      />
      <span className="relative" style={{ color: side === 'ask' ? '#c2185b' : '#0b7a47' }}>{p.toFixed(2)}</span>
      <span className="relative text-right">{q}</span>
    </div>
  )
  return (
    <Frame title="price-time priority · two heaps">
      <div className="border-2 border-[var(--ca-ink)] bg-white">
        <div className={`${MONO} grid grid-cols-2 border-b-2 border-[var(--ca-ink)] px-2 py-1 text-[10px] font-bold uppercase tracking-widest`}>
          <span>price</span><span className="text-right">qty</span>
        </div>
        {asks.map(([p, q]) => row(p, q, 'ask'))}
        <div className={`${MONO} bg-[var(--ca-yellow)] px-2 py-1 text-center text-[11px] font-bold uppercase tracking-widest`}>spread 0.20 · mid 101.00</div>
        {bids.map(([p, q]) => row(p, q, 'bid'))}
      </div>
      <p className="ca-hand mt-1.5 text-xl tall:mt-3 tall:sm:text-2xl">O(log n) insert, lazy cancel ✂️</p>
    </Frame>
  )
}

const PANELS: Record<Panel, () => React.JSX.Element> = {
  terminal: Terminal,
  pipeline: Pipeline,
  'rag-table': RagTable,
  'fraud-table': FraudTable,
  'vol-curve': VolCurve,
  'order-book': OrderBook,
}

export function ProjectPanel({ kind }: { kind: Panel }) {
  const C = PANELS[kind]
  return <C />
}
