import { useState } from 'preact/hooks';
import type { MdsSegmentMap } from '@data/types';

interface Props {
  maps: MdsSegmentMap[];
}

export default function MdsPerceptualExplorer({ maps }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = maps[activeIndex] ?? maps[0];

  const width = 540;
  const height = 340;
  const padL = 50;
  const padR = 32;
  const padT = 26;
  const padB = 42;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const [xMin, xMax] = current.xDomain;
  const [yMin, yMax] = current.yDomain;

  const toX = (val: number) => padL + ((val - xMin) / (xMax - xMin)) * plotW;
  const toY = (val: number) => padT + ((yMax - val) / (yMax - yMin)) * plotH;

  const originX = toX(0);
  const originY = toY(0);

  return (
    <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
      {/* Segment Tabs */}
      <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
        <div role="tablist" aria-label="MDS Perceptual Map Segments" class="flex flex-wrap gap-1.5">
          {maps.map((m, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={m.id}
                type="button"
                role="tab"
                id={`mds-tab-${m.id}`}
                aria-selected={isSelected}
                aria-controls={`mds-panel-${m.id}`}
                onClick={() => setActiveIndex(idx)}
                class={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                  isSelected
                    ? 'bg-brand-primary text-white shadow-xs'
                    : 'bg-surface-alt text-ink-secondary hover:bg-brand-tint hover:text-brand-primary'
                }`}
              >
                {m.segment} ({m.digbyProducts.join(' & ')})
              </button>
            );
          })}
        </div>

        <span class="tabular-nums rounded-full bg-brand-tint px-3 py-1 text-xs font-extrabold text-brand-dark">
          Explained Variance: {current.totalVariance.toFixed(2)}%
        </span>
      </div>

      {/* Active Segment Panel */}
      <div
        id={`mds-panel-${current.id}`}
        role="tabpanel"
        aria-labelledby={`mds-tab-${current.id}`}
        class="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12"
      >
        {/* SVG Perceptual Map */}
        <div class="lg:col-span-7">
          <div class="rounded-xl border border-brand-primary/20 bg-surface-alt/50 p-3">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              class="w-full"
              role="img"
              aria-label={`Multidimensional Scaling perceptual map for ${current.title}. PC1 explains ${current.pc1Variance}% and PC2 explains ${current.pc2Variance}% of variance.`}
            >
              <rect x={padL} y={padT} width={plotW} height={plotH} fill="#ffffff" stroke="#1755fb" stroke-width="1.5" rx="6" />

              {/* Origin Crosshairs */}
              <line x1={originX} y1={padT} x2={originX} y2={padT + plotH} stroke="#cbd5e1" stroke-dasharray="4 4" stroke-width="1.2" />
              <line x1={padL} y1={originY} x2={padL + plotW} y2={originY} stroke="#cbd5e1" stroke-dasharray="4 4" stroke-width="1.2" />

              {/* Perception Vectors */}
              {current.vectors.map((vec) => {
                const vx = toX(vec.x);
                const vy = toY(vec.y);
                return (
                  <g key={vec.label}>
                    <line x1={originX} y1={originY} x2={vx} y2={vy} stroke="#94a3b8" stroke-width="1.2" stroke-opacity="0.7" />
                    <text
                      x={vx + (vec.x >= 0 ? 4 : -4)}
                      y={vy + (vec.y >= 0 ? -4 : 10)}
                      text-anchor={vec.x >= 0 ? 'start' : 'end'}
                      fill="#64748b"
                      font-size="8.5"
                      font-weight="600"
                    >
                      {vec.label}
                    </text>
                  </g>
                );
              })}

              {/* Sensor Points */}
              {current.points.map((pt) => {
                const px = toX(pt.x);
                const py = toY(pt.y);
                return (
                  <g key={pt.name}>
                    {pt.isDigby && (
                      <circle cx={px} cy={py} r="13" fill="#1755fb" fill-opacity="0.16" />
                    )}
                    <circle
                      cx={px}
                      cy={py}
                      r={pt.isDigby ? 6.5 : 4.2}
                      fill={pt.isDigby ? '#1755fb' : '#64748b'}
                      stroke="#ffffff"
                      stroke-width="1.8"
                    />
                    <text
                      x={px}
                      y={py - (pt.isDigby ? 11 : 8)}
                      text-anchor="middle"
                      fill={pt.isDigby ? '#0f3bb5' : '#334155'}
                      font-size={pt.isDigby ? '11' : '9.5'}
                      font-weight={pt.isDigby ? '800' : '600'}
                    >
                      {pt.name}
                    </text>
                  </g>
                );
              })}

              {/* Axis labels */}
              <text x={padL + plotW / 2} y={height - 8} text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">
                PC1 ({current.pc1Variance.toFixed(2)}%)
              </text>
              <text
                x="16"
                y={padT + plotH / 2}
                text-anchor="middle"
                fill="#0f172a"
                font-size="10.5"
                font-weight="700"
                transform={`rotate(-90 16 ${padT + plotH / 2})`}
              >
                PC2 ({current.pc2Variance.toFixed(2)}%)
              </text>
            </svg>
          </div>
          <div class="mt-2.5 flex items-center gap-4 text-xs text-ink-muted">
            <span class="inline-flex items-center gap-1.5 font-bold text-brand-primary">
              <span class="h-3 w-3 rounded-full bg-brand-primary" aria-hidden="true" /> Digby Sensor
            </span>
            <span class="inline-flex items-center gap-1.5 font-semibold text-slate-600">
              <span class="h-2.5 w-2.5 rounded-full bg-slate-500" aria-hidden="true" /> Competing Sensor (Industry C165559)
            </span>
            <span class="inline-flex items-center gap-1.5">
              <span class="h-0.5 w-4 bg-slate-400" aria-hidden="true" /> Customer Perception Vector
            </span>
          </div>
        </div>

        {/* Narrative & Key Takeaway */}
        <div class="flex flex-col justify-between gap-4 lg:col-span-5">
          <div>
            <p class="text-xs font-bold tracking-wider text-brand-primary uppercase">
              Perceptual Map — {current.segment}
            </p>
            <h4 class="mt-1 text-lg font-extrabold text-ink-primary">{current.title}</h4>
            <p class="tabular-nums mt-1 text-xs font-bold text-ink-muted">
              PC1: {current.pc1Variance.toFixed(2)}% • PC2: {current.pc2Variance.toFixed(2)}%
            </p>
            <p class="mt-3 text-sm leading-relaxed text-ink-secondary">{current.analysis}</p>
          </div>

          <div class="overflow-hidden rounded-xl border border-brand-primary/30 bg-brand-tint">
            <div class="bg-brand-primary px-4 py-2 text-xs font-extrabold tracking-wide text-white uppercase">
              Key Takeaway — FY 2035 R&amp;D Priority
            </div>
            <p class="p-4 text-sm font-semibold leading-relaxed text-brand-dark">
              {current.keyTakeaway}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
