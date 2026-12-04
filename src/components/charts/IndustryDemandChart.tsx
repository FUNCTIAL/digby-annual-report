import { useState } from 'preact/hooks';
import type { IndustryDemandPoint } from '@data/types';

interface Props {
  data: IndustryDemandPoint[];
  horizon: string;
}

const numberFmt = new Intl.NumberFormat('en-US');

export default function IndustryDemandChart({ data, horizon }: Props) {
  const latestYear = data[data.length - 1]?.year ?? 2034;
  const [selectedYear, setSelectedYear] = useState<number>(latestYear);

  const selectedIndex = Math.max(
    0,
    data.findIndex((d) => d.year === selectedYear),
  );
  const selected = data[selectedIndex] ?? data[data.length - 1];
  const previous = selectedIndex > 0 ? data[selectedIndex - 1] : null;
  const baseline = data[0];

  const yoyGrowthPct =
    previous && previous.demandUnits > 0
      ? ((selected.demandUnits - previous.demandUnits) / previous.demandUnits) * 100
      : null;

  const cumulativeGrowthPct =
    baseline && baseline.demandUnits > 0
      ? ((selected.demandUnits - baseline.demandUnits) / baseline.demandUnits) * 100
      : 0;

  const multipleVsBase =
    baseline && baseline.demandUnits > 0 ? selected.demandUnits / baseline.demandUnits : 1;

  // SVG coordinate system
  const svgWidth = 400;
  const svgHeight = 166;
  const leftPad = 42;
  const rightPad = 14;
  const topPad = 18;
  const bottomY = 138;
  const plotWidth = svgWidth - leftPad - rightPad;
  const plotHeight = bottomY - topPad;
  const maxDemand = 65_000_000;

  const xForIndex = (idx: number) =>
    data.length > 1 ? leftPad + (idx / (data.length - 1)) * plotWidth : leftPad;
  const yForDemand = (units: number) => bottomY - (units / maxDemand) * plotHeight;

  const points = data.map((d, idx) => ({
    ...d,
    x: xForIndex(idx),
    y: yForDemand(d.demandUnits),
  }));

  const linePath = points
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(' ');

  const areaPath =
    points.length > 0
      ? `${linePath} L${points[points.length - 1].x.toFixed(1)},${bottomY} L${points[0].x.toFixed(1)},${bottomY} Z`
      : '';

  const selectedPoint = points[selectedIndex] ?? points[points.length - 1];

  return (
    <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="text-xs font-extrabold tracking-wide text-ink-muted uppercase">
          Total Industry Demand ({horizon})
        </span>
        <span class="tabular-nums rounded-full bg-brand-tint px-2.5 py-0.5 text-xs font-extrabold text-brand-primary">
          {numberFmt.format(selected.demandUnits)} units
        </span>
      </div>

      <svg
        viewBox={`0 0 ${svgWidth} ${svgHeight}`}
        class="mt-3 w-full"
        role="img"
        aria-label={`Area chart of annual total industry sensor demand from FY 2026 (${numberFmt.format(baseline.demandUnits)} units) to FY 2034 (${numberFmt.format(data[data.length - 1].demandUnits)} units)`}
      >
        <defs>
          <linearGradient id="industryDemandFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#1755fb" stop-opacity="0.32" />
            <stop offset="100%" stop-color="#1755fb" stop-opacity="0.04" />
          </linearGradient>
        </defs>

        {/* Horizontal gridlines */}
        {[0, 20, 40, 60].map((m) => {
          const y = yForDemand(m * 1_000_000);
          return (
            <g key={m}>
              <line x1={leftPad} y1={y} x2={svgWidth - rightPad} y2={y} stroke="#e2e8f0" stroke-width="1" />
              <text
                x={leftPad - 7}
                y={y + 3.5}
                text-anchor="end"
                fill="#64748b"
                font-size="9.5"
                font-weight="600"
              >
                {m}M
              </text>
            </g>
          );
        })}

        {/* Area & line plotted from exact annual figures */}
        <path d={areaPath} fill="url(#industryDemandFill)" />
        <path
          d={linePath}
          fill="none"
          stroke="#1755fb"
          stroke-width="2.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />

        {/* Active year vertical hairline */}
        {selectedPoint && (
          <line
            x1={selectedPoint.x}
            y1={selectedPoint.y}
            x2={selectedPoint.x}
            y2={bottomY}
            stroke="#1755fb"
            stroke-width="1.2"
            stroke-dasharray="3 3"
            opacity="0.6"
          />
        )}

        {/* Interactive data points & X-axis labels */}
        {points.map((pt, idx) => {
          const isSelected = pt.year === selected.year;
          const isEndpoint = idx === 0 || idx === points.length - 1;
          const stepWidth = data.length > 1 ? plotWidth / (data.length - 1) : plotWidth;
          const labelText = isEndpoint ? String(pt.year) : `'${String(pt.year).slice(-2)}`;

          return (
            <g
              key={pt.year}
              class="cursor-pointer outline-none"
              tabIndex={0}
              role="button"
              aria-pressed={isSelected}
              aria-label={`FY ${pt.year}: ${numberFmt.format(pt.demandUnits)} units`}
              onMouseEnter={() => setSelectedYear(pt.year)}
              onClick={() => setSelectedYear(pt.year)}
              onFocus={() => setSelectedYear(pt.year)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedYear(pt.year);
                }
              }}
            >
              {/* Invisible wide hit column for effortless hover/tap */}
              <rect
                x={pt.x - stepWidth / 2}
                y={topPad - 6}
                width={stepWidth}
                height={bottomY - topPad + 28}
                fill="transparent"
              />

              {isSelected && (
                <circle cx={pt.x} cy={pt.y} r="7" fill="#1755fb" fill-opacity="0.18" />
              )}

              <circle
                cx={pt.x}
                cy={pt.y}
                r={isSelected ? '4' : '2.75'}
                fill={isSelected ? '#1755fb' : '#ffffff'}
                stroke="#1755fb"
                stroke-width={isSelected ? '2' : '1.75'}
              />

              <text
                x={pt.x}
                y={bottomY + 16}
                text-anchor={idx === 0 ? 'start' : idx === points.length - 1 ? 'end' : 'middle'}
                dx={idx === 0 ? -4 : idx === points.length - 1 ? 4 : 0}
                fill={isSelected ? '#1755fb' : '#64748b'}
                font-size={isSelected ? '9.5' : '9'}
                font-weight={isSelected ? '800' : '600'}
              >
                {labelText}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Selected Year Readout Strip */}
      <div class="tabular-nums mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-brand-primary/15 bg-brand-tint/60 px-3 py-2 text-xs">
        <div class="flex items-center gap-2">
          <span class="rounded-md bg-brand-primary px-1.5 py-0.5 text-[11px] font-extrabold text-white">
            FY {selected.year}
          </span>
          <span class="font-extrabold text-ink-primary">
            {(selected.demandUnits / 1_000_000).toFixed(2)}M units
          </span>
        </div>
        <div class="flex items-center gap-2.5 font-semibold text-ink-secondary">
          <span class="font-bold text-brand-dark">
            {yoyGrowthPct !== null ? `+${yoyGrowthPct.toFixed(1)}% YoY` : 'Base Year'}
          </span>
          <span class="text-slate-300" aria-hidden="true">
            |
          </span>
          <span>
            {selected.year === baseline.year
              ? '1.00× baseline'
              : `+${cumulativeGrowthPct.toFixed(1)}% (${multipleVsBase.toFixed(2)}×)`}
          </span>
        </div>
      </div>
    </div>
  );
}
