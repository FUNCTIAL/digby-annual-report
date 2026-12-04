import { useState } from 'preact/hooks';
import type { SensorProduct } from '@data/types';

interface Props {
  products: SensorProduct[];
}

const ORDERED_NAMES = ['Dell', 'Dune', 'Duck', 'Dream', 'Dumbo', 'Daze', 'Dodo', 'Dot'];

export default function OperationsCharts({ products }: Props) {
  const [tab, setTab] = useState<'revenue' | 'awareness' | 'utilization'>('revenue');

  const ordered = ORDERED_NAMES.map((name) => products.find((p) => p.name === name)).filter(
    (p): p is SensorProduct => p !== undefined,
  );

  return (
    <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
      <div class="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p class="text-xs font-bold tracking-wider text-brand-primary uppercase">
            Pages 13–15 • Interactive Commercial &amp; Plant Visuals
          </p>
          <h3 class="mt-1 text-lg font-extrabold text-ink-primary">
            {tab === 'revenue' && 'Product Revenue Mix ($536.79M Total)'}
            {tab === 'awareness' && 'Customer Awareness & Accessibility by Product (%)'}
            {tab === 'utilization' && 'Plant Utilization Rate (%) & Contribution Margin (%)'}
          </h3>
        </div>

        <div
          role="tablist"
          aria-label="Commercial and operations charts"
          class="inline-flex flex-wrap rounded-xl border border-slate-200 bg-surface-alt p-1 text-xs font-bold"
        >
          {[
            { id: 'revenue', label: 'Revenue ($M)' },
            { id: 'awareness', label: 'Awareness & Access' },
            { id: 'utilization', label: 'Plant Util. & CM' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id as typeof tab)}
              class={`rounded-lg px-3 py-1.5 transition-colors ${
                tab === item.id
                  ? 'bg-brand-primary text-white shadow-xs'
                  : 'text-ink-muted hover:text-brand-primary'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: Product Revenue Horizontal Bar Chart */}
      {tab === 'revenue' && (
        <div class="mt-5 space-y-3" role="tabpanel">
          {ordered.map((p) => (
            <div key={p.name} class="grid grid-cols-12 items-center gap-3 text-sm">
              <div class="col-span-3 sm:col-span-2">
                <span class="font-extrabold text-ink-primary">{p.name}</span>
                <span class="block text-[11px] font-medium text-ink-muted">{p.primarySegment}</span>
              </div>
              <div class="col-span-6 sm:col-span-7">
                <div class="h-6 w-full overflow-hidden rounded-lg bg-slate-100">
                  <div
                    class="flex h-full items-center justify-end rounded-lg bg-brand-primary px-2 text-xs font-bold text-white transition-all duration-300"
                    style={{ width: `${(p.revenueM / 120) * 100}%` }}
                  >
                    {p.revenueM >= 55 ? `$${p.revenueM.toFixed(1)}M` : ''}
                  </div>
                </div>
              </div>
              <div class="tabular-nums col-span-3 text-right">
                <span class="font-extrabold text-ink-primary">${p.revenueM.toFixed(1)}M</span>
                <span class="ml-1.5 text-xs font-bold text-brand-primary">({p.revenueMixPct}%)</span>
              </div>
            </div>
          ))}
          <p class="pt-2 text-xs text-ink-muted">
            Seven of eight products achieved positive YoY revenue growth. Dell ($108.35M; 25.49× ROI) and Dune ($95.06M; 22.11× ROI) contributed 37.9% of total revenue, while Dodo surged +201.4% YoY.
          </p>
        </div>
      )}

      {/* TAB 2: Awareness & Accessibility Grouped Bar Chart */}
      {tab === 'awareness' && (
        <div class="mt-5" role="tabpanel">
          <div class="mb-4 flex flex-wrap items-center gap-5 text-xs font-semibold text-ink-secondary">
            <span class="inline-flex items-center gap-2">
              <span class="h-3 w-3 rounded-xs bg-blue-400" aria-hidden="true" />
              Customer Awareness (%) — Avg. 89.75% (+4.38 pp YoY)
            </span>
            <span class="inline-flex items-center gap-2">
              <span class="h-3 w-3 rounded-xs bg-brand-primary" aria-hidden="true" />
              Channel Accessibility (%) — Avg. 99.50% (8/8 &gt; 90% target)
            </span>
          </div>
          <div class="overflow-x-auto">
            <svg
              viewBox="0 0 720 260"
              class="min-w-[580px] w-full"
              role="img"
              aria-label="Grouped bar chart comparing Customer Awareness (87% to 94%) and Channel Accessibility (99% to 100%) across all 8 Digby sensors"
            >
              {[0, 20, 40, 60, 80, 100].map((tick) => {
                const y = 220 - (tick / 100) * 185;
                return (
                  <g key={tick}>
                    <line x1="42" y1={y} x2="704" y2={y} stroke="#e2e8f0" stroke-width="1" />
                    <text x="34" y={y + 4} text-anchor="end" fill="#64748b" font-size="10" font-weight="600">
                      {tick}%
                    </text>
                  </g>
                );
              })}
              {/* 90% Target dashed line */}
              <line x1="42" y1={220 - 0.9 * 185} x2="704" y2={220 - 0.9 * 185} stroke="#0f3bb5" stroke-dasharray="4 4" stroke-width="1.2" />
              <text x="702" y={220 - 0.9 * 185 - 5} text-anchor="end" fill="#0f3bb5" font-size="9" font-weight="700">
                90% Target
              </text>

              {ordered.map((p, idx) => {
                const gx = 56 + idx * 81;
                const awH = (p.awarenessPct / 100) * 185;
                const acH = (p.accessibilityPct / 100) * 185;
                return (
                  <g key={p.name}>
                    <rect x={gx} y={220 - awH} width="26" height={awH} rx="4" fill="#60a5fa" />
                    <text x={gx + 13} y={220 - awH - 5} text-anchor="middle" fill="#334155" font-size="9.5" font-weight="700">
                      {p.awarenessPct}
                    </text>
                    <rect x={gx + 30} y={220 - acH} width="26" height={acH} rx="4" fill="#1755fb" />
                    <text x={gx + 43} y={220 - acH - 5} text-anchor="middle" fill="#0f3bb5" font-size="9.5" font-weight="800">
                      {p.accessibilityPct}
                    </text>
                    <text x={gx + 28} y="242" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">
                      {p.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      )}

      {/* TAB 3: Plant Utilization & Contribution Margin */}
      {tab === 'utilization' && (
        <div class="mt-5" role="tabpanel">
          <div class="mb-4 flex flex-wrap items-center gap-5 text-xs font-semibold text-ink-secondary">
            <span class="inline-flex items-center gap-2">
              <span class="h-3 w-3 rounded-xs bg-brand-primary" aria-hidden="true" />
              Plant Utilization Rate (%) — 168.3% Plant Average
            </span>
            <span class="inline-flex items-center gap-2">
              <span class="h-3 w-3 rounded-xs bg-teal-400" aria-hidden="true" />
              Product Contribution Margin (%) — 45.4% Portfolio Margin (#2 of 6)
            </span>
          </div>
          <div class="overflow-x-auto">
            <svg
              viewBox="0 0 720 265"
              class="min-w-[580px] w-full"
              role="img"
              aria-label="Grouped bar chart comparing Plant Utilization Rate (131% to 198%) and Product Contribution Margin (36% to 58%) across all 8 Digby products"
            >
              {[0, 50, 100, 150, 200].map((tick) => {
                const y = 225 - (tick / 200) * 190;
                return (
                  <g key={tick}>
                    <line x1="42" y1={y} x2="704" y2={y} stroke="#e2e8f0" stroke-width="1" />
                    <text x="34" y={y + 4} text-anchor="end" fill="#64748b" font-size="10" font-weight="600">
                      {tick}%
                    </text>
                  </g>
                );
              })}

              {ordered.map((p, idx) => {
                const gx = 56 + idx * 81;
                const utilH = (p.plantUtilizationPct / 200) * 190;
                const cmH = (p.contributionMarginPct / 200) * 190;
                return (
                  <g key={p.name}>
                    <rect x={gx} y={225 - utilH} width="26" height={utilH} rx="4" fill="#1755fb" />
                    <text x={gx + 13} y={225 - utilH - 5} text-anchor="middle" fill="#0f3bb5" font-size="9.5" font-weight="800">
                      {p.plantUtilizationPct}
                    </text>
                    <rect x={gx + 30} y={225 - cmH} width="26" height={cmH} rx="4" fill="#2dd4bf" />
                    <text x={gx + 43} y={225 - cmH - 5} text-anchor="middle" fill="#0f766e" font-size="9.5" font-weight="800">
                      {p.contributionMarginPct}
                    </text>
                    <text x={gx + 28} y="246" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">
                      {p.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      )}
    </div>
  );
}
