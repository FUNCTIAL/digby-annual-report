import { useState } from 'preact/hooks';
import type { EightYearMetric } from '@data/types';

interface Props {
  data: EightYearMetric[];
}

export default function EightYearExpansionChart({ data }: Props) {
  const [viewMode, setViewMode] = useState<'stacked' | 'margin'>('stacked');
  const [selectedYear, setSelectedYear] = useState<number>(2034);

  const selected = data.find((d) => d.year === selectedYear) ?? data[data.length - 1];
  const maxSales = 600;
  const chartHeight = 250;
  const chartBottom = 285;
  const leftPad = 56;
  const stepX = 76;

  return (
    <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p class="text-xs font-bold tracking-wider text-brand-primary uppercase">
            Page 17 • 8-Year Trajectory (2026–2034)
          </p>
          <h3 class="mt-1 text-xl font-extrabold text-ink-primary">
            Sales &amp; Contribution Margin Expansion
          </h3>
          <p class="mt-1 text-sm text-ink-muted">
            Total Sales ($M) split by Contribution Margin and Variable Costs — TQM maxed out in 2031 ($0 spend 2032–2034).
          </p>
        </div>

        <div
          class="inline-flex rounded-xl border border-slate-200 bg-surface-alt p-1 text-xs font-bold"
          role="tablist"
          aria-label="Chart display mode"
        >
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'stacked'}
            onClick={() => setViewMode('stacked')}
            class={`rounded-lg px-3 py-1.5 transition-colors ${
              viewMode === 'stacked'
                ? 'bg-brand-primary text-white shadow-xs'
                : 'text-ink-muted hover:text-brand-primary'
            }`}
          >
            Sales &amp; CM ($M)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'margin'}
            onClick={() => setViewMode('margin')}
            class={`rounded-lg px-3 py-1.5 transition-colors ${
              viewMode === 'margin'
                ? 'bg-brand-primary text-white shadow-xs'
                : 'text-ink-muted hover:text-brand-primary'
            }`}
          >
            Margin % Trend
          </button>
        </div>
      </div>

      {/* Legend */}
      <div class="mt-4 flex flex-wrap items-center gap-5 text-xs font-semibold text-ink-secondary">
        {viewMode === 'stacked' ? (
          <>
            <span class="inline-flex items-center gap-2">
              <span class="h-3 w-3 rounded-xs bg-brand-primary" aria-hidden="true" />
              Contribution Margin ($M)
            </span>
            <span class="inline-flex items-center gap-2">
              <span class="h-3 w-3 rounded-xs bg-slate-300" aria-hidden="true" />
              Variable Costs ($M)
            </span>
          </>
        ) : (
          <span class="inline-flex items-center gap-2">
            <span class="h-3 w-3 rounded-full bg-brand-primary" aria-hidden="true" />
            Contribution Margin % of Sales (28.3% → 45.4%, +17.1 pp)
          </span>
        )}
        <span class="inline-flex items-center gap-1.5 rounded-full bg-brand-tint px-2.5 py-0.5 font-bold text-brand-dark">
          ★ 2031: TQM Maxed Out ($0 spend 2032–2034)
        </span>
      </div>

      {/* Interactive SVG */}
      <div class="mt-4 overflow-x-auto">
        <svg
          viewBox="0 0 760 326"
          class="min-w-[640px] w-full"
          role="img"
          aria-label="Eight-year sales and contribution margin expansion chart from FY 2026 ($101.1M, 28.3% margin) to FY 2034 ($536.8M, 45.4% margin)"
        >
          {viewMode === 'stacked' ? (
            <>
              {[0, 100, 200, 300, 400, 500, 600].map((tick) => {
                const y = chartBottom - (tick / maxSales) * chartHeight;
                return (
                  <g key={tick}>
                    <line x1={leftPad} y1={y} x2="742" y2={y} stroke="#e2e8f0" stroke-width="1" />
                    <text x={leftPad - 8} y={y + 4} text-anchor="end" fill="#64748b" font-size="10.5" font-weight="600">
                      ${tick}M
                    </text>
                  </g>
                );
              })}

              {/* TQM Maxed Out Callout Pointer on 2031 (index 5) */}
              <g transform={`translate(${leftPad + 5 * stepX + 26}, 46)`}>
                <rect x="-86" y="-22" width="172" height="36" rx="8" fill="#eef3ff" stroke="#1755fb" stroke-width="1.2" />
                <text x="0" y="-7" text-anchor="middle" fill="#0f3bb5" font-size="10" font-weight="800">
                  TQM Maxed Out
                </text>
                <text x="0" y="7" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="600">
                  ($0 spend 2032–2034)
                </text>
                <line x1="0" y1="14" x2="0" y2="66" stroke="#1755fb" stroke-width="1.5" stroke-dasharray="3 3" />
                <polygon points="-4,62 4,62 0,70" fill="#1755fb" />
              </g>

              {data.map((row, idx) => {
                const x = leftPad + idx * stepX + 10;
                const barW = 46;
                const cmH = (row.contributionMarginM / maxSales) * chartHeight;
                const vcH = (row.variableCostsM / maxSales) * chartHeight;
                const totalH = cmH + vcH;
                const isSelected = row.year === selected.year;

                return (
                  <g
                    key={row.year}
                    class="cursor-pointer"
                    onMouseEnter={() => setSelectedYear(row.year)}
                    onClick={() => setSelectedYear(row.year)}
                  >
                    {/* Variable Costs top segment */}
                    <rect
                      x={x}
                      y={chartBottom - totalH}
                      width={barW}
                      height={vcH}
                      rx="4"
                      fill={isSelected ? '#cbd5e1' : '#e2e8f0'}
                    />
                    {/* Contribution Margin bottom segment */}
                    <rect
                      x={x}
                      y={chartBottom - cmH}
                      width={barW}
                      height={cmH}
                      rx="3"
                      fill={isSelected ? '#0f3bb5' : '#1755fb'}
                    />
                    {isSelected && (
                      <rect
                        x={x - 2}
                        y={chartBottom - totalH - 2}
                        width={barW + 4}
                        height={totalH + 4}
                        rx="6"
                        fill="none"
                        stroke="#1755fb"
                        stroke-width="2"
                      />
                    )}
                    {/* Total Sales Label */}
                    <text
                      x={x + barW / 2}
                      y={chartBottom - totalH - 8}
                      text-anchor="middle"
                      fill="#0f172a"
                      font-size="10.5"
                      font-weight="800"
                    >
                      ${row.totalSalesM.toFixed(1)}M
                    </text>
                    {/* CM interior label */}
                    {cmH >= 20 && (
                      <text
                        x={x + barW / 2}
                        y={chartBottom - 7}
                        text-anchor="middle"
                        fill="#ffffff"
                        font-size="9.5"
                        font-weight="700"
                      >
                        {row.contributionMarginM.toFixed(1)}
                      </text>
                    )}
                    {/* Year label */}
                    <text
                      x={x + barW / 2}
                      y={chartBottom + 20}
                      text-anchor="middle"
                      fill={isSelected ? '#1755fb' : '#334155'}
                      font-size="11.5"
                      font-weight={isSelected ? '800' : '600'}
                    >
                      {row.year}
                    </text>
                  </g>
                );
              })}
            </>
          ) : (
            <>
              {[20, 25, 30, 35, 40, 45, 50].map((tick) => {
                const y = chartBottom - ((tick - 20) / 30) * chartHeight;
                return (
                  <g key={tick}>
                    <line x1={leftPad} y1={y} x2="742" y2={y} stroke="#e2e8f0" stroke-width="1" />
                    <text x={leftPad - 8} y={y + 4} text-anchor="end" fill="#64748b" font-size="10.5" font-weight="600">
                      {tick}%
                    </text>
                  </g>
                );
              })}

              {/* Line path */}
              <polyline
                fill="none"
                stroke="#1755fb"
                stroke-width="3.5"
                stroke-linecap="round"
                stroke-linejoin="round"
                points={data
                  .map((row, idx) => {
                    const cx = leftPad + idx * stepX + 33;
                    const cy = chartBottom - ((row.contributionMarginPct - 20) / 30) * chartHeight;
                    return `${cx},${cy}`;
                  })
                  .join(' ')}
              />

              {data.map((row, idx) => {
                const cx = leftPad + idx * stepX + 33;
                const cy = chartBottom - ((row.contributionMarginPct - 20) / 30) * chartHeight;
                const isSelected = row.year === selected.year;
                return (
                  <g
                    key={row.year}
                    class="cursor-pointer"
                    onMouseEnter={() => setSelectedYear(row.year)}
                    onClick={() => setSelectedYear(row.year)}
                  >
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isSelected ? 8 : 5.5}
                      fill={isSelected ? '#0f3bb5' : '#1755fb'}
                      stroke="#ffffff"
                      stroke-width="2.5"
                    />
                    <text
                      x={cx}
                      y={cy - 13}
                      text-anchor="middle"
                      fill="#0f172a"
                      font-size="11"
                      font-weight="800"
                    >
                      {row.contributionMarginPct.toFixed(1)}%
                    </text>
                    <text
                      x={cx}
                      y={chartBottom + 20}
                      text-anchor="middle"
                      fill={isSelected ? '#1755fb' : '#334155'}
                      font-size="11.5"
                      font-weight={isSelected ? '800' : '600'}
                    >
                      {row.year}
                    </text>
                  </g>
                );
              })}
            </>
          )}
        </svg>
      </div>

      {/* Selected Year Inspection Bar */}
      <div class="mt-4 grid grid-cols-2 gap-3 rounded-xl border border-brand-primary/15 bg-brand-tint/70 p-4 sm:grid-cols-4">
        <div>
          <p class="text-[11px] font-bold tracking-wide text-ink-muted uppercase">Selected Fiscal Year</p>
          <p class="tabular-nums mt-0.5 text-lg font-extrabold text-brand-primary">FY {selected.year}</p>
        </div>
        <div>
          <p class="text-[11px] font-bold tracking-wide text-ink-muted uppercase">Total Sales</p>
          <p class="tabular-nums mt-0.5 text-lg font-extrabold text-ink-primary">
            ${selected.totalSalesM.toFixed(1)}M
          </p>
        </div>
        <div>
          <p class="text-[11px] font-bold tracking-wide text-ink-muted uppercase">Contribution Margin</p>
          <p class="tabular-nums mt-0.5 text-lg font-extrabold text-ink-primary">
            ${selected.contributionMarginM.toFixed(2)}M{' '}
            <span class="text-xs font-bold text-brand-primary">({selected.contributionMarginPct.toFixed(1)}%)</span>
          </p>
        </div>
        <div>
          <p class="text-[11px] font-bold tracking-wide text-ink-muted uppercase">Variable Costs</p>
          <p class="tabular-nums mt-0.5 text-lg font-extrabold text-ink-primary">
            ${selected.variableCostsM.toFixed(2)}M
          </p>
        </div>
      </div>
    </div>
  );
}
