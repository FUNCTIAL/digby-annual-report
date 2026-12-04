import { useState } from 'preact/hooks';
import type { SegmentRevenue } from '@data/types';

interface Props {
  segments: SegmentRevenue[];
  netProfitComparison: readonly { year: string; valueM: number }[];
}

const SLICE_COLORS = ['#1755fb', '#4278fc', '#7ba4fd', '#a8c6fe', '#cde1ff'];

export default function SegmentOverviewCharts({ segments, netProfitComparison }: Props) {
  const [activeSegmentId, setActiveSegmentId] = useState<string>(segments[0]?.id ?? 'traditional');
  const [showYearComparison, setShowYearComparison] = useState<'both' | '2034' | '2033'>('both');

  const activeSegment = segments.find((s) => s.id === activeSegmentId) ?? segments[0];

  // Build Donut arc paths (radius 68, strokeWidth 28)
  const radius = 68;
  const circumference = 2 * Math.PI * radius;
  let cumulativePct = 0;

  const slices = segments.map((seg, index) => {
    const startPct = cumulativePct;
    cumulativePct += seg.shareOfRevenue;
    const dashLength = (seg.shareOfRevenue / 100) * circumference;
    const dashOffset = -(startPct / 100) * circumference;
    return {
      ...seg,
      color: SLICE_COLORS[index % SLICE_COLORS.length],
      dashLength,
      dashOffset,
    };
  });

  const maxSegmentRev = 130;

  return (
    <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Revenue by Segment Interactive Donut (Page 4) */}
      <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7">
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p class="text-xs font-bold tracking-wider text-brand-primary uppercase">
              Page 4 • Revenue Mix
            </p>
            <h3 class="mt-1 text-lg font-extrabold text-ink-primary">
              Revenue by Segment ($536.8M Total)
            </h3>
          </div>
          <span class="rounded-full bg-brand-tint px-3 py-1 text-xs font-bold text-brand-dark">
            5 Balanced Markets
          </span>
        </div>

        <div class="mt-6 grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
          <div class="flex justify-center sm:col-span-5">
            <svg
              viewBox="0 0 180 180"
              class="h-52 w-52"
              role="img"
              aria-label="Donut chart showing FY 2034 revenue share by market segment: Traditional 22.4%, High End 22.3%, Low End 20.2%, Size 17.7%, Performance 17.4%"
            >
              <g transform="rotate(-90 90 90)">
                {slices.map((slice) => {
                  const isActive = slice.id === activeSegment.id;
                  return (
                    <circle
                      key={slice.id}
                      cx="90"
                      cy="90"
                      r={radius}
                      fill="transparent"
                      stroke={slice.color}
                      stroke-width={isActive ? 31 : 26}
                      stroke-dasharray={`${slice.dashLength} ${circumference}`}
                      stroke-dashoffset={slice.dashOffset}
                      class="cursor-pointer transition-all duration-200"
                      onMouseEnter={() => setActiveSegmentId(slice.id)}
                      onClick={() => setActiveSegmentId(slice.id)}
                    >
                      <title>{`${slice.name}: ${slice.shareOfRevenue}% ($${slice.revenue2034}M)`}</title>
                    </circle>
                  );
                })}
              </g>
              <text x="90" y="84" text-anchor="middle" fill="#0f172a" font-size="20" font-weight="800">
                $536M
              </text>
              <text x="90" y="102" text-anchor="middle" fill="#475569" font-size="9.5" font-weight="600">
                FY 2034 Revenue
              </text>
            </svg>
          </div>

          <div class="space-y-2 sm:col-span-7">
            {slices.map((slice) => {
              const isActive = slice.id === activeSegment.id;
              return (
                <button
                  key={slice.id}
                  type="button"
                  onClick={() => setActiveSegmentId(slice.id)}
                  onMouseEnter={() => setActiveSegmentId(slice.id)}
                  class={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                    isActive
                      ? 'border-brand-primary bg-brand-tint shadow-xs'
                      : 'border-slate-100 bg-surface-alt hover:border-brand-primary/30'
                  }`}
                >
                  <span class="flex items-center gap-2.5">
                    <span
                      class="h-3 w-3 shrink-0 rounded-full"
                      style={{ backgroundColor: slice.color }}
                      aria-hidden="true"
                    />
                    <span class="text-sm font-bold text-ink-primary">{slice.name}</span>
                  </span>
                  <span class="tabular-nums flex items-center gap-3 text-sm">
                    <span class="font-semibold text-ink-muted">${slice.revenue2034.toFixed(1)}M</span>
                    <span class="w-14 text-right font-extrabold text-brand-primary">
                      {slice.shareOfRevenue.toFixed(1)}%
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Segment Detail Box */}
        <div class="mt-5 rounded-xl border border-brand-primary/15 bg-brand-tint/60 p-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-sm font-extrabold text-brand-dark">
              {activeSegment.name} Segment — ${activeSegment.revenue2034.toFixed(1)}M ({activeSegment.shareOfRevenue}%)
            </span>
            <span class="tabular-nums text-xs font-bold text-ink-secondary">
              FY 2033: ${activeSegment.revenue2033.toFixed(1)}M → FY 2034: ${activeSegment.revenue2034.toFixed(1)}M
            </span>
          </div>
          <p class="mt-1.5 text-xs leading-relaxed text-ink-secondary">{activeSegment.description}</p>
        </div>
      </div>

      {/* Net Profit 2033 vs 2034 & Market Share Card (Page 4) */}
      <div class="flex flex-col justify-between gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-5">
        <div>
          <p class="text-xs font-bold tracking-wider text-brand-primary uppercase">
            Page 4 • Bottom-Line Expansion
          </p>
          <h3 class="mt-1 text-lg font-extrabold text-ink-primary">
            Net Profit Growth ($M)
          </h3>
          <p class="mt-1 text-xs text-ink-muted">
            Net profit climbed from $60.9M in FY 2033 to $92.5M in FY 2034 (+$31.6M YoY).
          </p>

          <svg
            viewBox="0 0 320 185"
            class="mt-4 w-full"
            role="img"
            aria-label="Bar chart comparing Net Profit: 2033 was $60.9M and 2034 was $92.5M"
          >
            {[0, 25, 50, 75, 100].map((tick) => {
              const y = 152 - (tick / 100) * 124;
              return (
                <g key={tick}>
                  <line x1="36" y1={y} x2="304" y2={y} stroke="#e2e8f0" stroke-width="1" />
                  <text x="30" y={y + 4} text-anchor="end" fill="#64748b" font-size="10" font-weight="600">
                    ${tick}M
                  </text>
                </g>
              );
            })}

            {netProfitComparison.map((item, idx) => {
              const barH = (item.valueM / 100) * 124;
              const x = idx === 0 ? 78 : 186;
              const y = 152 - barH;
              return (
                <g key={item.year}>
                  <rect
                    x={x}
                    y={y}
                    width="72"
                    height={barH}
                    rx="8"
                    fill={idx === 1 ? '#1755fb' : '#93c5fd'}
                  />
                  <text
                    x={x + 36}
                    y={y - 8}
                    text-anchor="middle"
                    fill={idx === 1 ? '#1755fb' : '#334155'}
                    font-size="13"
                    font-weight="800"
                  >
                    ${item.valueM.toFixed(1)}M
                  </text>
                  <text
                    x={x + 36}
                    y="172"
                    text-anchor="middle"
                    fill="#0f172a"
                    font-size="12"
                    font-weight="700"
                  >
                    FY {item.year}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Segment YoY Toggle Mini-Panel */}
        <div class="rounded-xl border border-slate-200 bg-surface-alt p-4">
          <div class="flex items-center justify-between gap-2">
            <span class="text-xs font-extrabold tracking-wide text-ink-primary uppercase">
              Segment Revenue ($M)
            </span>
            <div class="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 text-[11px] font-bold">
              {(['both', '2034', '2033'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setShowYearComparison(mode)}
                  class={`rounded-md px-2 py-0.5 transition-colors ${
                    showYearComparison === mode
                      ? 'bg-brand-primary text-white'
                      : 'text-ink-muted hover:text-brand-primary'
                  }`}
                >
                  {mode === 'both' ? 'YoY' : mode}
                </button>
              ))}
            </div>
          </div>

          <div class="mt-3 space-y-2.5">
            {segments.map((seg) => (
              <div key={seg.id} class="text-xs">
                <div class="mb-1 flex items-center justify-between">
                  <span class="font-bold text-ink-primary">{seg.name}</span>
                  <span class="tabular-nums font-semibold text-ink-muted">
                    {showYearComparison !== '2034' && (
                      <span class="mr-2 text-slate-500">’33: ${seg.revenue2033.toFixed(1)}M</span>
                    )}
                    {showYearComparison !== '2033' && (
                      <span class="font-extrabold text-brand-primary">’34: ${seg.revenue2034.toFixed(1)}M</span>
                    )}
                  </span>
                </div>
                <div class="space-y-1">
                  {showYearComparison !== '2034' && (
                    <div class="h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                      <div
                        class="h-full rounded-full bg-blue-300"
                        style={{ width: `${(seg.revenue2033 / maxSegmentRev) * 100}%` }}
                      />
                    </div>
                  )}
                  {showYearComparison !== '2033' && (
                    <div class="h-2 w-full overflow-hidden rounded-full bg-slate-200">
                      <div
                        class="h-full rounded-full bg-brand-primary"
                        style={{ width: `${(seg.revenue2034 / maxSegmentRev) * 100}%` }}
                      />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
