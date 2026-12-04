import { useState } from "preact/hooks";
import type { SensorProduct } from "@data/types";

interface Props {
  products: SensorProduct[];
}

const SEGMENT_COLORS: Record<SensorProduct["primarySegment"], string> = {
  Size: "#f97316",
  Performance: "#10b981",
  "Low End": "#1755fb",
  "High End": "#8b5cf6",
  Traditional: "#ef4444",
};

function pieWedgePath(cx: number, cy: number, r: number, pct: number): string {
  const clamped = Math.min(99.99, Math.max(0, pct));
  const startAngle = -Math.PI / 2;
  const endAngle = startAngle + (clamped / 100) * Math.PI * 2;
  const x1 = cx + r * Math.cos(startAngle);
  const y1 = cy + r * Math.sin(startAngle);
  const x2 = cx + r * Math.cos(endAngle);
  const y2 = cy + r * Math.sin(endAngle);
  const largeArc = clamped > 50 ? 1 : 0;
  return `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
}

export default function GeMcKinseyChart({ products }: Props) {
  const [selectedName, setSelectedName] = useState<string>("Dell");
  const [sizingMode, setSizingMode] = useState<"segment" | "captured">(
    "segment",
  );

  const selected = products.find((p) => p.name === selectedName) ?? products[0];

  // Plot geometry: X = CPOS (53.5..61.5), Y = SATT (24..50)
  const xMin = 53.5;
  const xMax = 61.5;
  const yMin = 24;
  const yMax = 50;
  const padL = 56;
  const padR = 28;
  const padT = 26;
  const padB = 46;
  const width = 560;
  const height = 350;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const toX = (cpos: number) => padL + ((cpos - xMin) / (xMax - xMin)) * plotW;
  const toY = (satt: number) => padT + ((yMax - satt) / (yMax - yMin)) * plotH;

  // Proportional area scaling: r ∝ sqrt(value)
  const getRadius = (product: SensorProduct) => {
    if (sizingMode === "segment") {
      // Scale total segment size (7,608 to 21,707 units in 000s) -> r ~ 18px..31px
      return Math.sqrt(product.segmentSizeUnits / 21707) * 31;
    }
    // Scale captured Digby volume (Segment Size × Share) -> r ~ 15px..31px
    const capturedUnits =
      product.segmentSizeUnits * (product.segSharePct / 100);
    return 6 + Math.sqrt(capturedUnits / 6186.5) * 25;
  };

  const sortedProducts = [...products].sort(
    (a, b) => getRadius(b) - getRadius(a),
  );

  return (
    <div class="space-y-6">
      <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-7">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 class="text-sm font-extrabold text-ink-primary">
                Digby Inc. Sensor Portfolio 2034 — SATT vs. CPOS
              </h4>
              <p class="mt-0.5 text-[11px] font-medium text-ink-muted">
                {sizingMode === "segment"
                  ? "Bubble area = Total Segment Size (Units) • Shaded wedge = Digby Segment Share (%)"
                  : "Bubble area = Digby Captured Volume (Segment Size × Segment Share)"}
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Bubble area sizing mode"
              class="inline-flex rounded-lg border border-slate-200 bg-surface-alt p-0.5 text-[11px] font-bold"
            >
              <button
                type="button"
                role="tab"
                aria-selected={sizingMode === "segment"}
                onClick={() => setSizingMode("segment")}
                class={`rounded-md px-2.5 py-1 transition-colors ${
                  sizingMode === "segment"
                    ? "bg-brand-primary text-white shadow-xs"
                    : "text-ink-muted hover:text-brand-primary"
                }`}
              >
                Segment Size + Share
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={sizingMode === "captured"}
                onClick={() => setSizingMode("captured")}
                class={`rounded-md px-2.5 py-1 transition-colors ${
                  sizingMode === "captured"
                    ? "bg-brand-primary text-white shadow-xs"
                    : "text-ink-muted hover:text-brand-primary"
                }`}
              >
                Captured Volume
              </button>
            </div>
          </div>

          <svg
            viewBox={`0 0 ${width} ${height}`}
            class="mt-3 w-full"
            role="img"
            aria-label="GE-McKinsey Multifactor Bubble Chart plotting all 8 Digby sensors across CPOS (55 to 60), SATT (27 to 46), Segment Size (7,608 to 21,707 units), and Segment Share (15.1% to 44.1%)"
          >
            {/* Plot background */}
            <rect
              x={padL}
              y={padT}
              width={plotW}
              height={plotH}
              fill="#f8fafc"
              stroke="#1755fb"
              stroke-width="1.5"
              rx="6"
            />

            {/* Grid lines X (54..61) */}
            {[54, 55, 56, 57, 58, 59, 60, 61].map((tick) => {
              const x = toX(tick);
              return (
                <g key={tick}>
                  <line
                    x1={x}
                    y1={padT}
                    x2={x}
                    y2={padT + plotH}
                    stroke="#e2e8f0"
                    stroke-width="1"
                  />
                  <text
                    x={x}
                    y={height - 24}
                    text-anchor="middle"
                    fill="#475569"
                    font-size="10.5"
                    font-weight="600"
                  >
                    {tick}
                  </text>
                </g>
              );
            })}

            {/* Grid lines Y (25..50) */}
            {[25, 30, 35, 40, 45, 50].map((tick) => {
              const y = toY(tick);
              return (
                <g key={tick}>
                  <line
                    x1={padL}
                    y1={y}
                    x2={padL + plotW}
                    y2={y}
                    stroke="#e2e8f0"
                    stroke-width="1"
                  />
                  <text
                    x={padL - 8}
                    y={y + 4}
                    text-anchor="end"
                    fill="#475569"
                    font-size="10.5"
                    font-weight="600"
                  >
                    {tick}
                  </text>
                </g>
              );
            })}

            {/* Axis Labels */}
            <text
              x={padL + plotW / 2}
              y={height - 6}
              text-anchor="middle"
              fill="#0f172a"
              font-size="11"
              font-weight="700"
            >
              Competitive Position — CPOS (X-Axis)
            </text>
            <text
              x="16"
              y={padT + plotH / 2}
              text-anchor="middle"
              fill="#0f172a"
              font-size="11"
              font-weight="700"
              transform={`rotate(-90 16 ${padT + plotH / 2})`}
            >
              Segment Attractiveness — SATT (Y-Axis)
            </text>

            {/* Bubbles */}
            {sortedProducts.map((product) => {
              const cx = toX(product.geDisplayCpos);
              const cy = toY(product.geDisplaySatt);
              const r = getRadius(product);
              const isSelected = product.name === selected.name;
              const fill = SEGMENT_COLORS[product.primarySegment];

              const labelOffset =
                product.name === "Dune"
                  ? { dx: -(r + 7), dy: 4, anchor: "end" }
                  : product.name === "Dodo"
                    ? { dx: -(r + 7), dy: 4, anchor: "end" }
                    : product.name === "Dot"
                      ? { dx: r + 7, dy: 4, anchor: "start" }
                      : product.name === "Dell"
                        ? { dx: r + 6, dy: -16, anchor: "start" }
                        : product.name === "Dream"
                          ? { dx: -(r + 7), dy: 18, anchor: "end" }
                          : product.name === "Dumbo"
                            ? { dx: r + 7, dy: 18, anchor: "start" }
                            : product.name === "Duck"
                              ? { dx: -(r + 7), dy: 4, anchor: "end" }
                              : { dx: r + 7, dy: 4, anchor: "start" };

              return (
                <g
                  key={product.name}
                  class="cursor-pointer"
                  onMouseEnter={() => setSelectedName(product.name)}
                  onClick={() => setSelectedName(product.name)}
                >
                  <title>{`${product.name} (${product.primarySegment}) — CPOS: ${product.cpos}, SATT: ${product.satt}, Segment Size: ${product.segmentSizeUnits.toLocaleString()} units, Share: ${product.segSharePct}%`}</title>

                  {sizingMode === "segment" ? (
                    <>
                      {/* Outer total segment circle */}
                      <circle
                        cx={cx}
                        cy={cy}
                        r={r}
                        fill={fill}
                        fill-opacity={isSelected ? 0.26 : 0.18}
                        stroke={isSelected ? "#0f172a" : fill}
                        stroke-width={isSelected ? 2.4 : 1.5}
                      />
                      {/* Inner Digby segment share pie wedge */}
                      <path
                        d={pieWedgePath(cx, cy, r, product.segSharePct)}
                        fill={fill}
                        fill-opacity={isSelected ? 0.95 : 0.82}
                        stroke="#ffffff"
                        stroke-width="1"
                      />
                    </>
                  ) : (
                    <circle
                      cx={cx}
                      cy={cy}
                      r={r}
                      fill={fill}
                      fill-opacity={isSelected ? 0.92 : 0.72}
                      stroke={isSelected ? "#0f172a" : "#ffffff"}
                      stroke-width={isSelected ? 2.5 : 1.5}
                    />
                  )}

                  <text
                    x={cx + labelOffset.dx}
                    y={cy + labelOffset.dy}
                    text-anchor={labelOffset.anchor}
                    fill={isSelected ? "#1755fb" : "#0f172a"}
                    font-size={isSelected ? "12" : "11"}
                    font-weight={isSelected ? "800" : "700"}
                  >
                    {product.name}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Selected Sensor Inspector */}
        <div class="flex flex-col justify-between rounded-2xl border border-brand-primary/20 bg-brand-tint/55 p-5 lg:col-span-5">
          <div>
            <p class="text-xs font-bold tracking-wider text-brand-primary uppercase">
              Inspect Sensor Position
            </p>
            <div class="mt-2.5 flex flex-wrap gap-1.5">
              {products.map((p) => {
                const active = p.name === selected.name;
                return (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => setSelectedName(p.name)}
                    class={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                      active
                        ? "bg-brand-primary text-white shadow-xs"
                        : "bg-white text-ink-secondary hover:bg-brand-tint-strong hover:text-brand-dark"
                    }`}
                  >
                    {p.name}
                  </button>
                );
              })}
            </div>

            <div class="mt-5 rounded-xl border border-brand-primary/15 bg-white p-4">
              <div class="flex items-center justify-between gap-2">
                <div>
                  <h4 class="text-xl font-extrabold text-ink-primary">
                    {selected.name}
                  </h4>
                  <p class="text-xs font-bold text-brand-primary">
                    {selected.primarySegment} Segment
                  </p>
                </div>
                <span class="tabular-nums rounded-lg bg-brand-tint px-3 py-1.5 text-sm font-extrabold text-brand-primary">
                  ${selected.revenueM.toFixed(1)}M
                </span>
              </div>

              <dl class="tabular-nums mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-3 text-xs">
                <div>
                  <dt class="text-ink-muted">CPOS (X) / SATT (Y)</dt>
                  <dd class="mt-0.5 text-sm font-extrabold text-ink-primary">
                    {selected.cpos} / {selected.satt}
                  </dd>
                </div>
                <div>
                  <dt class="text-ink-muted">Segment Share</dt>
                  <dd class="mt-0.5 text-sm font-extrabold text-ink-primary">
                    {selected.segSharePct.toFixed(1)}%
                  </dd>
                </div>
                <div>
                  <dt class="text-ink-muted">Segment Size (Units)</dt>
                  <dd class="mt-0.5 text-sm font-extrabold text-ink-primary">
                    {selected.segmentSizeUnits.toLocaleString()}
                  </dd>
                </div>
                <div>
                  <dt class="text-ink-muted">Share Units</dt>
                  <dd class="mt-0.5 text-sm font-extrabold text-ink-primary">
                    {Math.round(
                      selected.segmentSizeUnits * (selected.segSharePct / 100),
                    ).toLocaleString()}
                  </dd>
                </div>
                {/*<div>
                  <dt class="text-ink-muted">Customer Survey / CM</dt>
                  <dd class="mt-0.5 text-sm font-bold text-ink-primary">
                    {selected.survey} • {selected.contributionMarginPct}%
                  </dd>
                </div>
                <div>
                  <dt class="text-ink-muted">List Price / MTBF</dt>
                  <dd class="mt-0.5 text-sm font-bold text-ink-primary">
                    ${selected.listPrice.toFixed(2)} •{" "}
                    {(selected.mtbfHrs / 1000).toFixed(0)}k hr
                  </dd>
                </div>*/}
                <div>
                  <dt class="text-ink-muted">Customer Survey</dt>
                  <dd class="mt-0.5 text-sm font-bold text-ink-primary">
                    {selected.survey}
                  </dd>
                </div>
                <div>
                  <dt class="text-ink-muted">List Price</dt>
                  <dd class="mt-0.5 text-sm font-bold text-ink-primary">
                    ${selected.listPrice.toFixed(2)}
                  </dd>
                </div>
              </dl>

              {selected.highlightNote && (
                <p class="mt-3 rounded-lg bg-surface-alt px-3 py-2 text-xs leading-relaxed text-ink-secondary">
                  {selected.highlightNote}
                </p>
              )}
            </div>
          </div>

          <p class="mt-4 text-xs leading-relaxed text-ink-muted">
            Overlapping CPOS/SATT pairs (
            <strong class="text-ink-primary">Daze &amp; Duck</strong> at 60/27;{" "}
            <strong class="text-ink-primary">Dell, Dumbo &amp; Dream</strong> at
            60/35) are slightly offset visually for legibility while reporting
            exact coordinates.
          </p>
        </div>
      </div>

      {/* Synced GE-McKinsey Input Dataset Table */}
      <div class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-3.5">
          <h4 class="text-xs font-extrabold tracking-wider text-brand-primary uppercase">
            GE-McKinsey Multifactor Dataset — Click Any Row to Highlight Bubble
          </h4>
          <span class="tabular-nums text-xs font-semibold text-ink-muted">
            5 Segments • 60,873 Total Industry Demand (000s)
          </span>
        </div>
        <div class="table-scroll overflow-x-auto">
          <table
            class="w-full min-w-[660px] border-collapse text-left text-xs sm:text-sm"
            aria-label="GE-McKinsey Portfolio Coordinates, Segment Size, and Segment Share"
          >
            <thead>
              <tr class="bg-surface-alt text-xs font-bold text-ink-secondary">
                <th scope="col" class="px-5 py-3">
                  Product
                </th>
                <th scope="col" class="px-5 py-3">
                  Primary Segment
                </th>
                <th scope="col" class="px-5 py-3 text-center">
                  CPOS (X-Axis)
                </th>
                <th scope="col" class="px-5 py-3 text-center">
                  SATT (Y-Axis)
                </th>
                <th scope="col" class="px-5 py-3 text-right">
                  Segment Size (Units)
                </th>
                <th scope="col" class="px-5 py-3 text-right">
                  Segment Share
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200">
              {products.map((p) => {
                const isSelected = p.name === selected.name;
                return (
                  <tr
                    key={p.name}
                    onClick={() => setSelectedName(p.name)}
                    class={`cursor-pointer transition-colors ${
                      isSelected
                        ? "bg-brand-tint font-bold text-brand-dark"
                        : "bg-white hover:bg-surface-alt"
                    }`}
                  >
                    <td class="px-5 py-2.5 font-extrabold">
                      <span class="inline-flex items-center gap-2">
                        <span
                          class="h-2.5 w-2.5 rounded-full"
                          style={{
                            backgroundColor: SEGMENT_COLORS[p.primarySegment],
                          }}
                          aria-hidden="true"
                        />
                        {p.name}
                      </span>
                    </td>
                    <td class="px-5 py-2.5 text-ink-secondary">
                      {p.primarySegment}
                    </td>
                    <td class="px-5 py-2.5 text-center font-bold text-brand-primary">
                      {p.cpos}
                    </td>
                    <td class="px-5 py-2.5 text-center font-semibold">
                      {p.satt}
                    </td>
                    <td class="px-5 py-2.5 text-right font-semibold">
                      {p.segmentSizeUnits.toLocaleString()}
                    </td>
                    <td class="px-5 py-2.5 text-right font-extrabold text-ink-primary">
                      {p.segSharePct.toFixed(1)}%
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
