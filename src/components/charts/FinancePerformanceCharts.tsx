import { useState } from 'preact/hooks';
import type {
  BalanceSheetStackItem,
  BondTranche,
  CapitalReturnItem,
  ComparativeBarMetric,
  PlantUtilizationRow,
  RevenueAllocationSlice,
  SegmentDemandOutlook,
  StrategicRoadmapStep,
} from '@data/types';

interface Props {
  revenueBreakdown: RevenueAllocationSlice[];
  returnRatios: ComparativeBarMetric[];
  stockPrice: {
    readonly y2033: number;
    readonly y2034: number;
    readonly exactClosing2034: string;
    readonly changeLabel: string;
    readonly marketCap: string;
    readonly peRatio: string;
    readonly bookValuePerShare: string;
    readonly eps2033: number;
    readonly eps2034: number;
    readonly epsGrowthLabel: string;
  };
  incomeDollars: ComparativeBarMetric[];
  incomeMargins: ComparativeBarMetric[];
  costStructure: ComparativeBarMetric[];
  incomeHighlights: string[];
  assetsStack: BalanceSheetStackItem[];
  fundingStack: BalanceSheetStackItem[];
  capitalStructurePct: ComparativeBarMetric[];
  equityVsDebt: ComparativeBarMetric[];
  cashFlowBridge: ComparativeBarMetric[];
  closingCash: {
    readonly y2033M: number;
    readonly y2034M: number;
    readonly exact2034K: number;
  };
  capitalReturned: CapitalReturnItem[];
  shareholderReturnSummary: {
    readonly totalReturnedM: string;
    readonly subtitle: string;
    readonly dividendNote: string;
  };
  marketSnapshotBullets: string[];
  demandOutlook: SegmentDemandOutlook[];
  plantUtilization: PlantUtilizationRow[];
  debtProfile: {
    readonly totalBondsM: string;
    readonly creditRating: string;
    readonly leverageActual: number;
    readonly leverageTargetMin: number;
    readonly leverageTargetMax: number;
    readonly leverageScaleMin: number;
    readonly leverageScaleMax: number;
    readonly tranches: readonly BondTranche[];
  };
  strategicRoadmap: StrategicRoadmapStep[];
}

type FinanceTab = 'earnings' | 'capital' | 'outlook';

const intFmt = new Intl.NumberFormat('en-US');

export default function FinancePerformanceCharts(props: Props) {
  const [activeTab, setActiveTab] = useState<FinanceTab>('earnings');
  const [selectedSliceId, setSelectedSliceId] = useState<string>(
    props.revenueBreakdown[0]?.id ?? 'materials',
  );
  const [incomeChartMode, setIncomeChartMode] = useState<'dollars' | 'margins'>('dollars');

  const activeSlice =
    props.revenueBreakdown.find((s) => s.id === selectedSliceId) ?? props.revenueBreakdown[0];

  // Donut geometry
  const donutRadius = 64;
  const donutCirc = 2 * Math.PI * donutRadius;
  const totalSlicePct = props.revenueBreakdown.reduce((acc, s) => acc + s.sharePct, 0);
  let cumulativePct = 0;

  const tabs: { id: FinanceTab; label: string; badge: string }[] = [
    { id: 'earnings', label: 'Earnings & Cost Structure', badge: 'FY 2034 vs 2033' },
    { id: 'capital', label: 'Balance Sheet, Cash Flow & Returns', badge: '$143.8M Returned' },
    { id: 'outlook', label: '2035 Outlook, Capacity & Debt', badge: 'Roadmap' },
  ];

  // Cash flow diverging SVG bounds
  const cfMin = -200;
  const cfMax = 150;
  const cfTop = 18;
  const cfBottom = 200;
  const cfPlotH = cfBottom - cfTop;
  const cfZeroY = cfTop + (cfMax / (cfMax - cfMin)) * cfPlotH;
  const cfY = (val: number) => cfTop + ((cfMax - val) / (cfMax - cfMin)) * cfPlotH;

  // Leverage gauge math
  const levRange = props.debtProfile.leverageScaleMax - props.debtProfile.leverageScaleMin;
  const levToPct = (v: number) =>
    Math.min(100, Math.max(0, ((v - props.debtProfile.leverageScaleMin) / levRange) * 100));

  const totalDemand2034 = props.demandOutlook.reduce((sum, s) => sum + s.actual2034K, 0);
  const totalDemand2035 = props.demandOutlook.reduce((sum, s) => sum + s.projected2035K, 0);

  return (
    <div class="space-y-6">
      {/* Section Tabs */}
      <div
        class="flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-xs"
        role="tablist"
        aria-label="Financial analysis perspectives"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              class={`flex flex-1 min-w-[200px] items-center justify-between gap-2 rounded-xl px-4 py-2.5 text-left text-xs font-extrabold transition-all sm:text-sm ${
                isActive
                  ? 'bg-brand-primary text-white shadow-xs'
                  : 'text-ink-secondary hover:bg-brand-tint hover:text-brand-primary'
              }`}
            >
              <span>{tab.label}</span>
              <span
                class={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                  isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-ink-muted'
                }`}
              >
                {tab.badge}
              </span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: EARNINGS & COST STRUCTURE */}
      {activeTab === 'earnings' && (
        <div class="space-y-6">
          {/* Row 1: Revenue Dollar Donut + Returns & Stock Price */}
          <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Donut: Where Each Sales Dollar Went */}
            <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 class="text-lg font-extrabold text-ink-primary">
                    Where Each Sales Dollar Went (FY 2034)
                  </h3>
                  <p class="mt-0.5 text-xs text-ink-muted">
                    Revenue breakdown across $536.79M total net sales — select a slice to inspect.
                  </p>
                </div>
                <span class="tabular-nums rounded-full bg-brand-tint px-3 py-1 text-xs font-extrabold text-brand-primary">
                  $536.79M Total
                </span>
              </div>

              <div class="mt-5 grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
                <div class="flex justify-center sm:col-span-5">
                  <svg
                    viewBox="0 0 180 180"
                    class="h-48 w-48"
                    role="img"
                    aria-label="Donut chart showing FY 2034 sales dollar allocation: Materials 36%, Labor and Carry 18.6%, Net profit 17.2%, Interest tax and profit share 14.1%, Depreciation and SG&A 13%, Other 1%"
                  >
                    <g transform="rotate(-90 90 90)">
                      {props.revenueBreakdown.map((slice) => {
                        const frac = slice.sharePct / totalSlicePct;
                        const segLen = frac * donutCirc;
                        const dashOffset = -(cumulativePct / totalSlicePct) * donutCirc;
                        cumulativePct += slice.sharePct;
                        const isSelected = slice.id === activeSlice.id;
                        return (
                          <circle
                            key={slice.id}
                            cx="90"
                            cy="90"
                            r={donutRadius}
                            fill="none"
                            stroke={slice.color}
                            stroke-width={isSelected ? '26' : '21'}
                            stroke-dasharray={`${segLen} ${donutCirc}`}
                            stroke-dashoffset={dashOffset}
                            class="cursor-pointer transition-all duration-200"
                            onMouseEnter={() => setSelectedSliceId(slice.id)}
                            onClick={() => setSelectedSliceId(slice.id)}
                          />
                        );
                      })}
                    </g>
                    <text
                      x="90"
                      y="84"
                      text-anchor="middle"
                      fill="#0f172a"
                      font-size="22"
                      font-weight="800"
                    >
                      {activeSlice.sharePct.toFixed(1)}%
                    </text>
                    <text
                      x="90"
                      y="102"
                      text-anchor="middle"
                      fill="#1755fb"
                      font-size="11"
                      font-weight="800"
                    >
                      ${activeSlice.amountM.toFixed(2)}M
                    </text>
                    <text
                      x="90"
                      y="116"
                      text-anchor="middle"
                      fill="#64748b"
                      font-size="9"
                      font-weight="600"
                    >
                      of sales dollar
                    </text>
                  </svg>
                </div>

                <div class="space-y-2 sm:col-span-7">
                  {props.revenueBreakdown.map((slice) => {
                    const isSelected = slice.id === activeSlice.id;
                    return (
                      <button
                        key={slice.id}
                        type="button"
                        onMouseEnter={() => setSelectedSliceId(slice.id)}
                        onClick={() => setSelectedSliceId(slice.id)}
                        class={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left text-xs transition-colors ${
                          isSelected
                            ? 'border-brand-primary bg-brand-tint'
                            : 'border-slate-100 bg-surface-alt hover:border-brand-primary/30'
                        }`}
                      >
                        <span class="flex items-center gap-2.5 font-bold text-ink-primary">
                          <span
                            class="h-3 w-3 shrink-0 rounded-xs"
                            style={{ backgroundColor: slice.color }}
                            aria-hidden="true"
                          />
                          {slice.label}
                        </span>
                        <span class="tabular-nums flex items-center gap-2.5">
                          <span class="text-ink-muted">${slice.amountM.toFixed(2)}M</span>
                          <span class="w-11 text-right font-extrabold text-brand-primary">
                            {slice.sharePct.toFixed(1)}%
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Returns (ROA, ROE), EPS & Stock Price */}
            <div class="flex flex-col justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-5">
              <div>
                <div class="flex items-center justify-between gap-2">
                  <h3 class="text-lg font-extrabold text-ink-primary">
                    Returns &amp; Equity Valuation
                  </h3>
                  <div class="flex items-center gap-3 text-[11px] font-bold">
                    <span class="inline-flex items-center gap-1.5 text-ink-muted">
                      <span class="h-2.5 w-2.5 rounded-xs bg-slate-300" aria-hidden="true" />
                      2033
                    </span>
                    <span class="inline-flex items-center gap-1.5 text-brand-primary">
                      <span class="h-2.5 w-2.5 rounded-xs bg-brand-primary" aria-hidden="true" />
                      2034
                    </span>
                  </div>
                </div>

                {/* ROA, ROE & EPS Grouped Bars */}
                <div class="tabular-nums mt-4 space-y-3.5">
                  {props.returnRatios.map((r) => (
                    <div key={r.id}>
                      <div class="flex items-center justify-between text-xs">
                        <span class="font-extrabold text-ink-primary">{r.label}</span>
                        {r.deltaLabel && (
                          <span class="rounded-full bg-brand-tint px-2 py-0.5 text-[11px] font-extrabold text-brand-primary">
                            {r.deltaLabel}
                          </span>
                        )}
                      </div>
                      <div class="mt-1.5 space-y-1.5">
                        <div class="flex items-center gap-2 text-xs">
                          <span class="w-9 font-semibold text-ink-muted">2033</span>
                          <div class="h-3.5 flex-1 overflow-hidden rounded-xs bg-slate-100">
                            <div
                              class="h-full bg-slate-400"
                              style={{ width: `${(r.y2033 / 50) * 100}%` }}
                            />
                          </div>
                          <span class="w-12 text-right font-bold text-ink-secondary">
                            {r.y2033.toFixed(1)}%
                          </span>
                        </div>
                        <div class="flex items-center gap-2 text-xs">
                          <span class="w-9 font-bold text-brand-primary">2034</span>
                          <div class="h-3.5 flex-1 overflow-hidden rounded-xs bg-slate-100">
                            <div
                              class="h-full bg-brand-primary"
                              style={{ width: `${(r.y2034 / 50) * 100}%` }}
                            />
                          </div>
                          <span class="w-12 text-right font-extrabold text-brand-primary">
                            {r.y2034.toFixed(1)}%
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Diluted EPS ($) Bar Comparison */}
                  <div>
                    <div class="flex items-center justify-between text-xs">
                      <span class="font-extrabold text-ink-primary">EPS ($)</span>
                      <span class="rounded-full bg-brand-tint px-2 py-0.5 text-[11px] font-extrabold text-brand-primary">
                        {props.stockPrice.epsGrowthLabel}
                      </span>
                    </div>
                    <div class="mt-1.5 space-y-1.5">
                      <div class="flex items-center gap-2 text-xs">
                        <span class="w-9 font-semibold text-ink-muted">2033</span>
                        <div class="h-3.5 flex-1 overflow-hidden rounded-xs bg-slate-100">
                          <div
                            class="h-full bg-slate-400"
                            style={{ width: `${(props.stockPrice.eps2033 / 30) * 100}%` }}
                          />
                        </div>
                        <span class="w-12 text-right font-bold text-ink-secondary">
                          ${props.stockPrice.eps2033.toFixed(1)}
                        </span>
                      </div>
                      <div class="flex items-center gap-2 text-xs">
                        <span class="w-9 font-bold text-brand-primary">2034</span>
                        <div class="h-3.5 flex-1 overflow-hidden rounded-xs bg-slate-100">
                          <div
                            class="h-full bg-brand-primary"
                            style={{ width: `${(props.stockPrice.eps2034 / 30) * 100}%` }}
                          />
                        </div>
                        <span class="w-12 text-right font-extrabold text-brand-primary">
                          ${props.stockPrice.eps2034.toFixed(1)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stock Price Comparison */}
              <div class="tabular-nums rounded-xl border border-brand-primary/15 bg-brand-tint/60 p-4">
                <div class="flex items-center justify-between text-xs">
                  <span class="font-extrabold text-brand-dark uppercase tracking-wide">
                    Stock Price ($)
                  </span>
                  <span class="font-extrabold text-brand-primary">
                    {props.stockPrice.exactClosing2034} ({props.stockPrice.changeLabel})
                  </span>
                </div>
                <div class="mt-2.5 space-y-2 text-xs">
                  <div class="flex items-center gap-2">
                    <span class="w-9 font-semibold text-ink-muted">2033</span>
                    <div class="h-4 flex-1 overflow-hidden rounded-xs bg-white">
                      <div
                        class="h-full bg-slate-400"
                        style={{ width: `${(props.stockPrice.y2033 / 200) * 100}%` }}
                      />
                    </div>
                    <span class="w-11 text-right font-bold text-ink-secondary">
                      ${props.stockPrice.y2033}
                    </span>
                  </div>
                  <div class="flex items-center gap-2">
                    <span class="w-9 font-bold text-brand-primary">2034</span>
                    <div class="h-4 flex-1 overflow-hidden rounded-xs bg-white">
                      <div
                        class="h-full bg-brand-primary"
                        style={{ width: `${(props.stockPrice.y2034 / 200) * 100}%` }}
                      />
                    </div>
                    <span class="w-11 text-right font-extrabold text-brand-primary">
                      ${props.stockPrice.y2034}
                    </span>
                  </div>
                </div>
                <div class="mt-3 flex flex-wrap gap-x-4 gap-y-1 border-t border-brand-primary/10 pt-2.5 text-[11px] font-semibold text-ink-secondary">
                  <span>
                    Market Cap: <strong class="text-ink-primary">{props.stockPrice.marketCap}</strong>
                  </span>
                  <span>
                    P/E: <strong class="text-ink-primary">{props.stockPrice.peRatio}</strong>
                  </span>
                  <span>
                    BVPS: <strong class="text-ink-primary">{props.stockPrice.bookValuePerShare}</strong>
                  </span>
                  <span>
                    EPS:{' '}
                    <strong class="text-brand-primary">
                      ${props.stockPrice.eps2033.toFixed(1)} → ${props.stockPrice.eps2034.toFixed(1)} (
                      {props.stockPrice.epsGrowthLabel})
                    </strong>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Row 2: Income Statement Comparison (Toggle Dollars vs Margins) */}
          <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div class="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 class="text-lg font-extrabold text-ink-primary">
                  Income Statement — 2033 vs 2034
                </h3>
                <p class="mt-0.5 text-xs text-ink-muted">
                  Toggle between absolute dollar progression ($ millions) and margin ratios (% of sales).
                </p>
              </div>
              <div
                class="inline-flex rounded-xl border border-slate-200 bg-surface-alt p-1 text-xs font-bold"
                role="tablist"
                aria-label="Income statement chart mode"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={incomeChartMode === 'dollars'}
                  onClick={() => setIncomeChartMode('dollars')}
                  class={`rounded-lg px-3 py-1.5 transition-colors ${
                    incomeChartMode === 'dollars'
                      ? 'bg-brand-primary text-white shadow-xs'
                      : 'text-ink-muted hover:text-brand-primary'
                  }`}
                >
                  Dollar Values ($M)
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={incomeChartMode === 'margins'}
                  onClick={() => setIncomeChartMode('margins')}
                  class={`rounded-lg px-3 py-1.5 transition-colors ${
                    incomeChartMode === 'margins'
                      ? 'bg-brand-primary text-white shadow-xs'
                      : 'text-ink-muted hover:text-brand-primary'
                  }`}
                >
                  Margins (% of Sales)
                </button>
              </div>
            </div>

            <div class="mt-4 overflow-x-auto">
              {incomeChartMode === 'dollars' ? (
                <svg
                  viewBox="0 0 720 245"
                  class="min-w-[540px] w-full"
                  role="img"
                  aria-label="Grouped bar chart comparing 2033 and 2034 income statement dollar values from Sales ($452.7M to $536.8M) through Net Profit ($60.9M to $92.5M)"
                >
                  {[0, 150, 300, 450, 600].map((tick) => {
                    const y = 205 - (tick / 600) * 175;
                    return (
                      <g key={tick}>
                        <line x1="54" y1={y} x2="704" y2={y} stroke="#e2e8f0" stroke-width="1" />
                        <text
                          x="46"
                          y={y + 3.5}
                          text-anchor="end"
                          fill="#64748b"
                          font-size="10"
                          font-weight="600"
                        >
                          ${tick}M
                        </text>
                      </g>
                    );
                  })}
                  {props.incomeDollars.map((item, idx) => {
                    const cx = 118 + idx * 128;
                    const h33 = (item.y2033 / 600) * 175;
                    const h34 = (item.y2034 / 600) * 175;
                    return (
                      <g key={item.id}>
                        <rect
                          x={cx - 38}
                          y={205 - h33}
                          width="34"
                          height={h33}
                          rx="4"
                          fill="#94a3b8"
                        />
                        <text
                          x={cx - 21}
                          y={205 - h33 - 6}
                          text-anchor="middle"
                          fill="#475569"
                          font-size="10"
                          font-weight="700"
                        >
                          {item.y2033.toFixed(1)}
                        </text>

                        <rect
                          x={cx + 4}
                          y={205 - h34}
                          width="34"
                          height={h34}
                          rx="4"
                          fill="#1755fb"
                        />
                        <text
                          x={cx + 21}
                          y={205 - h34 - 6}
                          text-anchor="middle"
                          fill="#1755fb"
                          font-size="10"
                          font-weight="800"
                        >
                          {item.y2034.toFixed(1)}
                        </text>

                        <text
                          x={cx}
                          y="227"
                          text-anchor="middle"
                          fill="#334155"
                          font-size="11"
                          font-weight="700"
                        >
                          {item.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              ) : (
                <svg
                  viewBox="0 0 720 245"
                  class="min-w-[540px] w-full"
                  role="img"
                  aria-label="Grouped bar chart comparing 2033 and 2034 margin percentages: Contribution margin 45.9% vs 45.4%, EBIT margin 27.0% vs 31.3%, Net margin 13.4% vs 17.2%, SG&A to sales 8.8% vs 7.6%"
                >
                  {[0, 10, 20, 30, 40, 50].map((tick) => {
                    const y = 205 - (tick / 50) * 175;
                    return (
                      <g key={tick}>
                        <line x1="54" y1={y} x2="704" y2={y} stroke="#e2e8f0" stroke-width="1" />
                        <text
                          x="46"
                          y={y + 3.5}
                          text-anchor="end"
                          fill="#64748b"
                          font-size="10"
                          font-weight="600"
                        >
                          {tick}%
                        </text>
                      </g>
                    );
                  })}
                  {props.incomeMargins.map((item, idx) => {
                    const cx = 136 + idx * 158;
                    const h33 = (item.y2033 / 50) * 175;
                    const h34 = (item.y2034 / 50) * 175;
                    return (
                      <g key={item.id}>
                        <rect
                          x={cx - 42}
                          y={205 - h33}
                          width="38"
                          height={h33}
                          rx="4"
                          fill="#94a3b8"
                        />
                        <text
                          x={cx - 23}
                          y={205 - h33 - 6}
                          text-anchor="middle"
                          fill="#475569"
                          font-size="10"
                          font-weight="700"
                        >
                          {item.y2033.toFixed(1)}%
                        </text>

                        <rect
                          x={cx + 4}
                          y={205 - h34}
                          width="38"
                          height={h34}
                          rx="4"
                          fill="#1755fb"
                        />
                        <text
                          x={cx + 23}
                          y={205 - h34 - 6}
                          text-anchor="middle"
                          fill="#1755fb"
                          font-size="10"
                          font-weight="800"
                        >
                          {item.y2034.toFixed(1)}%
                        </text>

                        <text
                          x={cx}
                          y="227"
                          text-anchor="middle"
                          fill="#334155"
                          font-size="11"
                          font-weight="700"
                        >
                          {item.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              )}
            </div>
          </div>

          {/* Row 3: Cost Structure (% of sales) + Highlights */}
          <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 class="text-lg font-extrabold text-ink-primary">
                  Cost Structure (% of Sales) — 2033 vs 2034
                </h3>
                <p class="mt-0.5 text-xs text-ink-muted">
                  Major operating leverage gains driven by lower depreciation (8.6% → 5.5%), SG&amp;A (8.8% → 7.6%), and interest (5.9% → 4.3%).
                </p>
              </div>
              <div class="flex items-center gap-3 text-xs font-bold">
                <span class="inline-flex items-center gap-1.5 text-ink-muted">
                  <span class="h-3 w-3 rounded-xs bg-slate-300" aria-hidden="true" />
                  2033
                </span>
                <span class="inline-flex items-center gap-1.5 text-brand-primary">
                  <span class="h-3 w-3 rounded-xs bg-brand-primary" aria-hidden="true" />
                  2034
                </span>
              </div>
            </div>

            <div class="mt-4 overflow-x-auto">
              <svg
                viewBox="0 0 740 225"
                class="min-w-[580px] w-full"
                role="img"
                aria-label="Grouped bar chart comparing 2033 and 2034 cost structure as a percentage of sales across Direct material, Direct labor, Depreciation, SG&A, Other, Interest, and Taxes"
              >
                {[0, 10, 20, 30, 40].map((tick) => {
                  const y = 186 - (tick / 40) * 156;
                  return (
                    <g key={tick}>
                      <line x1="48" y1={y} x2="726" y2={y} stroke="#e2e8f0" stroke-width="1" />
                      <text
                        x="40"
                        y={y + 3.5}
                        text-anchor="end"
                        fill="#64748b"
                        font-size="10"
                        font-weight="600"
                      >
                        {tick}%
                      </text>
                    </g>
                  );
                })}
                {props.costStructure.map((item, idx) => {
                  const cx = 96 + idx * 96;
                  const h33 = (item.y2033 / 40) * 156;
                  const h34 = (item.y2034 / 40) * 156;
                  return (
                    <g key={item.id}>
                      <rect
                        x={cx - 28}
                        y={186 - h33}
                        width="25"
                        height={h33}
                        rx="3"
                        fill="#cbd5e1"
                      />
                      <text
                        x={cx - 15.5}
                        y={186 - h33 - 5}
                        text-anchor="middle"
                        fill="#475569"
                        font-size="9"
                        font-weight="700"
                      >
                        {item.y2033.toFixed(1)}%
                      </text>

                      <rect
                        x={cx + 3}
                        y={186 - h34}
                        width="25"
                        height={h34}
                        rx="3"
                        fill="#1755fb"
                      />
                      <text
                        x={cx + 15.5}
                        y={186 - h34 - 5}
                        text-anchor="middle"
                        fill="#1755fb"
                        font-size="9"
                        font-weight="800"
                      >
                        {item.y2034.toFixed(1)}%
                      </text>

                      <text
                        x={cx}
                        y="207"
                        text-anchor="middle"
                        fill="#334155"
                        font-size="10"
                        font-weight="700"
                      >
                        {item.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Key Earnings Highlights */}
            <div class="mt-5 rounded-xl border border-brand-primary/15 bg-brand-tint/60 p-4">
              <p class="text-xs font-extrabold tracking-wider text-brand-primary uppercase">
                Key Earnings Highlights
              </p>
              <ul class="mt-2.5 grid grid-cols-1 gap-2 text-xs leading-relaxed text-ink-secondary md:grid-cols-2">
                {props.incomeHighlights.map((note) => (
                  <li key={note} class="flex items-start gap-2">
                    <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-primary" aria-hidden="true" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: BALANCE SHEET, CASH FLOW & CAPITAL RETURNS */}
      {activeTab === 'capital' && (
        <div class="space-y-6">
          {/* Row 1: Balance Sheet Assets & Funding + Capital Structure */}
          <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Stacked Balance Sheet Composition */}
            <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 class="text-lg font-extrabold text-ink-primary">
                    Balance Sheet — Assets &amp; Funding ($M)
                  </h3>
                  <p class="mt-0.5 text-xs text-ink-muted">
                    Total assets streamlined from $504.0M (2033) to $426.6M (2034) while lifting cash to $44.8M.
                  </p>
                </div>
              </div>

              <div class="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* Assets Stack */}
                <div>
                  <p class="text-xs font-extrabold tracking-wide text-ink-muted uppercase">
                    Assets ($M)
                  </p>
                  <svg
                    viewBox="0 0 240 205"
                    class="mt-2 w-full"
                    role="img"
                    aria-label="Stacked bar chart of Assets in 2033 ($504.0M) vs 2034 ($426.6M)"
                  >
                    {[
                      { year: '2033', total: 504.0, x: 52, key: 'y2033M' as const },
                      { year: '2034', total: 426.6, x: 148, key: 'y2034M' as const },
                    ].map((col) => {
                      let yCursor = 176;
                      return (
                        <g key={col.year}>
                          {props.assetsStack.map((seg) => {
                            const val = seg[col.key];
                            const h = (val / 560) * 152;
                            yCursor -= h;
                            return (
                              <g key={seg.label}>
                                <rect
                                  x={col.x - 28}
                                  y={yCursor}
                                  width="56"
                                  height={Math.max(2, h)}
                                  fill={seg.color}
                                  stroke="#ffffff"
                                  stroke-width="1"
                                />
                                {h >= 14 && (
                                  <text
                                    x={col.x}
                                    y={yCursor + h / 2 + 3.5}
                                    text-anchor="middle"
                                    fill="#ffffff"
                                    font-size="9"
                                    font-weight="700"
                                  >
                                    {val.toFixed(1)}
                                  </text>
                                )}
                              </g>
                            );
                          })}
                          <text
                            x={col.x}
                            y={yCursor - 7}
                            text-anchor="middle"
                            fill="#0f172a"
                            font-size="10"
                            font-weight="800"
                          >
                            ${col.total.toFixed(1)}M
                          </text>
                          <text
                            x={col.x}
                            y="194"
                            text-anchor="middle"
                            fill="#475569"
                            font-size="11"
                            font-weight="800"
                          >
                            {col.year}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                  <div class="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[11px] font-semibold text-ink-secondary">
                    {props.assetsStack.map((seg) => (
                      <span key={seg.label} class="inline-flex items-center gap-1">
                        <span
                          class="h-2.5 w-2.5 rounded-xs"
                          style={{ backgroundColor: seg.color }}
                          aria-hidden="true"
                        />
                        {seg.label}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Liabilities & Equity Stack */}
                <div>
                  <p class="text-xs font-extrabold tracking-wide text-ink-muted uppercase">
                    Liabilities &amp; Equity ($M)
                  </p>
                  <svg
                    viewBox="0 0 240 205"
                    class="mt-2 w-full"
                    role="img"
                    aria-label="Stacked bar chart of Liabilities and Equity in 2033 ($504.0M) vs 2034 ($426.6M)"
                  >
                    {[
                      { year: '2033', total: 504.0, x: 52, key: 'y2033M' as const },
                      { year: '2034', total: 426.6, x: 148, key: 'y2034M' as const },
                    ].map((col) => {
                      let yCursor = 176;
                      return (
                        <g key={col.year}>
                          {props.fundingStack.map((seg) => {
                            const val = seg[col.key];
                            const h = (val / 560) * 152;
                            yCursor -= h;
                            return (
                              <g key={seg.label}>
                                <rect
                                  x={col.x - 28}
                                  y={yCursor}
                                  width="56"
                                  height={Math.max(2, h)}
                                  fill={seg.color}
                                  stroke="#ffffff"
                                  stroke-width="1"
                                />
                                {h >= 14 && (
                                  <text
                                    x={col.x}
                                    y={yCursor + h / 2 + 3.5}
                                    text-anchor="middle"
                                    fill={seg.color === '#93c5fd' ? '#0f172a' : '#ffffff'}
                                    font-size="9"
                                    font-weight="700"
                                  >
                                    {val.toFixed(1)}
                                  </text>
                                )}
                              </g>
                            );
                          })}
                          <text
                            x={col.x}
                            y={yCursor - 7}
                            text-anchor="middle"
                            fill="#0f172a"
                            font-size="10"
                            font-weight="800"
                          >
                            ${col.total.toFixed(1)}M
                          </text>
                          <text
                            x={col.x}
                            y="194"
                            text-anchor="middle"
                            fill="#475569"
                            font-size="11"
                            font-weight="800"
                          >
                            {col.year}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                  <div class="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[11px] font-semibold text-ink-secondary">
                    {props.fundingStack.map((seg) => (
                      <span key={seg.label} class="inline-flex items-center gap-1">
                        <span
                          class="h-2.5 w-2.5 rounded-xs"
                          style={{ backgroundColor: seg.color }}
                          aria-hidden="true"
                        />
                        {seg.label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Capital Structure (% of Total Assets) & Equity vs Debt */}
            <div class="flex flex-col justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-5">
              <div>
                <h3 class="text-lg font-extrabold text-ink-primary">
                  Capital Structure (% of Total Assets)
                </h3>
                <div class="tabular-nums mt-4 space-y-3.5 text-xs">
                  {props.capitalStructurePct.map((row) => (
                    <div key={row.id}>
                      <div class="flex items-center justify-between font-bold text-ink-primary">
                        <span>{row.label}</span>
                        <span class="text-brand-primary">
                          {row.y2033.toFixed(1)}% → {row.y2034.toFixed(1)}%
                        </span>
                      </div>
                      <div class="mt-1.5 grid grid-cols-2 gap-2">
                        <div class="h-2.5 overflow-hidden rounded-full bg-slate-100">
                          <div
                            class="h-full bg-slate-400"
                            style={{ width: `${row.y2033}%` }}
                          />
                        </div>
                        <div class="h-2.5 overflow-hidden rounded-full bg-slate-100">
                          <div
                            class="h-full bg-brand-primary"
                            style={{ width: `${row.y2034}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div class="tabular-nums rounded-xl border border-slate-200 bg-surface-alt p-4">
                <p class="text-[11px] font-extrabold tracking-wide text-ink-muted uppercase">
                  Equity vs. Long-Term Debt ($M)
                </p>
                <div class="mt-2.5 grid grid-cols-2 gap-3">
                  {props.equityVsDebt.map((item) => (
                    <div key={item.id} class="rounded-lg bg-white p-3 border border-slate-100">
                      <p class="text-[11px] font-semibold text-ink-muted">{item.label}</p>
                      <p class="mt-1 text-lg font-extrabold text-brand-primary">
                        ${item.y2034.toFixed(1)}M
                      </p>
                      <p class="text-[11px] text-ink-muted">FY 2033: ${item.y2033.toFixed(1)}M</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Row 2: Cash Flow Bridge + Closing Cash */}
          <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-8">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 class="text-lg font-extrabold text-ink-primary">
                    Cash Flow — 2033 vs 2034 ($ Millions)
                  </h3>
                  <p class="mt-0.5 text-xs text-ink-muted">
                    Strong operating cash ($106.6M) plus plant divestiture (+$92.2M) funded -$172.8M financing outflows while lifting net cash by +$25.9M.
                  </p>
                </div>
                <div class="flex items-center gap-3 text-xs font-bold">
                  <span class="inline-flex items-center gap-1.5 text-ink-muted">
                    <span class="h-2.5 w-2.5 rounded-xs bg-slate-400" aria-hidden="true" />
                    2033
                  </span>
                  <span class="inline-flex items-center gap-1.5 text-brand-primary">
                    <span class="h-2.5 w-2.5 rounded-xs bg-brand-primary" aria-hidden="true" />
                    2034
                  </span>
                </div>
              </div>

              <div class="mt-4 overflow-x-auto">
                <svg
                  viewBox="0 0 600 232"
                  class="min-w-[480px] w-full"
                  role="img"
                  aria-label="Diverging bar chart comparing 2033 and 2034 cash flow across Operations, Investing, Financing, and Net Change"
                >
                  {[-200, -100, 0, 100, 150].map((tick) => {
                    const y = cfY(tick);
                    return (
                      <g key={tick}>
                        <line
                          x1="50"
                          y1={y}
                          x2="584"
                          y2={y}
                          stroke={tick === 0 ? '#334155' : '#e2e8f0'}
                          stroke-width={tick === 0 ? '1.4' : '1'}
                        />
                        <text
                          x="42"
                          y={y + 3.5}
                          text-anchor="end"
                          fill="#64748b"
                          font-size="9.5"
                          font-weight="600"
                        >
                          {tick}
                        </text>
                      </g>
                    );
                  })}

                  {props.cashFlowBridge.map((item, idx) => {
                    const cx = 122 + idx * 130;
                    const y33 = cfY(item.y2033);
                    const y34 = cfY(item.y2034);
                    const rect33Y = Math.min(cfZeroY, y33);
                    const rect33H = Math.abs(cfZeroY - y33);
                    const rect34Y = Math.min(cfZeroY, y34);
                    const rect34H = Math.abs(cfZeroY - y34);

                    return (
                      <g key={item.id}>
                        <rect
                          x={cx - 34}
                          y={rect33Y}
                          width="30"
                          height={Math.max(2, rect33H)}
                          rx="3"
                          fill="#94a3b8"
                        />
                        <text
                          x={cx - 19}
                          y={item.y2033 >= 0 ? rect33Y - 5 : rect33Y + rect33H + 11}
                          text-anchor="middle"
                          fill="#475569"
                          font-size="9.5"
                          font-weight="700"
                        >
                          {item.y2033.toFixed(1)}
                        </text>

                        <rect
                          x={cx + 4}
                          y={rect34Y}
                          width="30"
                          height={Math.max(2, rect34H)}
                          rx="3"
                          fill={item.y2034 >= 0 ? '#1755fb' : '#0f3bb5'}
                        />
                        <text
                          x={cx + 19}
                          y={item.y2034 >= 0 ? rect34Y - 5 : rect34Y + rect34H + 11}
                          text-anchor="middle"
                          fill="#1755fb"
                          font-size="9.5"
                          font-weight="800"
                        >
                          {item.y2034.toFixed(1)}
                        </text>

                        <text
                          x={cx}
                          y="223"
                          text-anchor="middle"
                          fill="#334155"
                          font-size="11"
                          font-weight="700"
                        >
                          {item.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            {/* Closing Cash Card */}
            <div class="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-4">
              <div>
                <h3 class="text-lg font-extrabold text-ink-primary">Closing Cash ($M)</h3>
                <p class="mt-0.5 text-xs text-ink-muted">
                  Zero emergency loan and zero current debt at year-end.
                </p>
              </div>

              <div class="tabular-nums my-6 flex items-end justify-center gap-8">
                <div class="flex flex-col items-center">
                  <span class="text-xs font-bold text-ink-secondary">
                    ${props.closingCash.y2033M.toFixed(1)}M
                  </span>
                  <div
                    class="mt-1.5 w-16 rounded-t-lg bg-slate-300"
                    style={{ height: `${(props.closingCash.y2033M / 50) * 130}px` }}
                  />
                  <span class="mt-2 text-xs font-bold text-ink-muted">2033</span>
                </div>
                <div class="flex flex-col items-center">
                  <span class="text-sm font-extrabold text-brand-primary">
                    ${props.closingCash.y2034M.toFixed(1)}M
                  </span>
                  <div
                    class="mt-1.5 w-16 rounded-t-lg bg-brand-primary"
                    style={{ height: `${(props.closingCash.y2034M / 50) * 130}px` }}
                  />
                  <span class="mt-2 text-xs font-extrabold text-brand-primary">2034</span>
                </div>
              </div>

              <div class="tabular-nums rounded-xl bg-brand-tint px-3.5 py-2.5 text-center text-xs font-bold text-brand-dark">
                Exact Year-End Cash: ${intFmt.format(props.closingCash.exact2034K)}K (+$25.9M YoY)
              </div>
            </div>
          </div>

          {/* Row 3: Capital Returned to Shareholders + Market Snapshot */}
          <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7">
              <h3 class="text-lg font-extrabold text-ink-primary">
                Capital Returned &amp; Debt Retired — FY 2034 ($M)
              </h3>
              <div class="tabular-nums mt-5 space-y-4">
                {props.capitalReturned.map((item) => (
                  <div key={item.id}>
                    <div class="flex items-center justify-between text-sm">
                      <span class="font-extrabold text-ink-primary">{item.label}</span>
                      <span class="font-extrabold text-brand-primary">
                        ${item.amountM.toFixed(1)}M
                      </span>
                    </div>
                    <div class="mt-1.5 h-5 w-full overflow-hidden rounded-md bg-slate-100">
                      <div
                        class="h-full rounded-md"
                        style={{
                          width: `${(item.amountM / 120) * 100}%`,
                          backgroundColor: item.color,
                        }}
                      />
                    </div>
                    <p class="mt-1 text-xs text-ink-muted">{item.note}</p>
                  </div>
                ))}
              </div>
            </div>

            <div class="flex flex-col justify-between gap-4 lg:col-span-5">
              <div class="rounded-2xl border border-brand-primary/20 bg-brand-primary p-6 text-white shadow-xs">
                <p class="text-xs font-bold tracking-wider text-blue-100 uppercase">
                  Shareholder Capital Return
                </p>
                <p class="tabular-nums mt-2 text-4xl font-extrabold">
                  {props.shareholderReturnSummary.totalReturnedM}
                </p>
                <p class="mt-1 text-sm font-semibold text-blue-100">
                  {props.shareholderReturnSummary.subtitle}
                </p>
                <p class="tabular-nums mt-3 inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-extrabold text-white">
                  {props.shareholderReturnSummary.dividendNote}
                </p>
              </div>

              <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                <p class="text-xs font-extrabold tracking-wider text-brand-primary uppercase">
                  Market Snapshot
                </p>
                <ul class="mt-2.5 space-y-2 text-xs leading-relaxed text-ink-secondary">
                  {props.marketSnapshotBullets.map((item) => (
                    <li key={item} class="flex items-start gap-2">
                      <span
                        class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-primary"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: 2035 OUTLOOK, CAPACITY & DEBT PROFILE */}
      {activeTab === 'outlook' && (
        <div class="space-y-6">
          {/* 1. Segment Demand Outlook (2034 Actual vs 2035 Projected) */}
          <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 class="text-lg font-extrabold text-ink-primary">
                  Segment Demand Outlook — 2034 Actual vs 2035 Projected (K Units)
                </h3>
                <p class="mt-0.5 text-xs text-ink-muted">
                  Projected industry demand rises from {intFmt.format(totalDemand2034)}K to{' '}
                  {intFmt.format(totalDemand2035)}K units, led by Performance (+19.8%), Size (+18.3%), and High End (+16.2%).
                </p>
              </div>
              <div class="flex items-center gap-3 text-xs font-bold">
                <span class="inline-flex items-center gap-1.5 text-ink-muted">
                  <span class="h-3 w-3 rounded-xs bg-blue-300" aria-hidden="true" />
                  2034 Actual
                </span>
                <span class="inline-flex items-center gap-1.5 text-brand-primary">
                  <span class="h-3 w-3 rounded-xs bg-brand-primary" aria-hidden="true" />
                  2035 Projected
                </span>
              </div>
            </div>

            <div class="mt-4 overflow-x-auto">
              <svg
                viewBox="0 0 740 245"
                class="min-w-[560px] w-full"
                role="img"
                aria-label="Grouped bar chart comparing 2034 actual and 2035 projected segment demand across Traditional, Low End, High End, Performance, and Size segments"
              >
                {[0, 5000, 10000, 15000, 20000, 25000].map((tick) => {
                  const y = 206 - (tick / 26000) * 168;
                  return (
                    <g key={tick}>
                      <line x1="56" y1={y} x2="726" y2={y} stroke="#e2e8f0" stroke-width="1" />
                      <text
                        x="48"
                        y={y + 3.5}
                        text-anchor="end"
                        fill="#64748b"
                        font-size="9.5"
                        font-weight="600"
                      >
                        {tick === 0 ? '0' : `${tick / 1000}K`}
                      </text>
                    </g>
                  );
                })}

                {props.demandOutlook.map((seg, idx) => {
                  const cx = 122 + idx * 134;
                  const h34 = (seg.actual2034K / 26000) * 168;
                  const h35 = (seg.projected2035K / 26000) * 168;
                  const topY = Math.min(206 - h34, 206 - h35);
                  return (
                    <g key={seg.segment}>
                      <rect
                        x={cx - 42}
                        y={206 - h34}
                        width="38"
                        height={h34}
                        rx="4"
                        fill="#93c5fd"
                      />
                      <text
                        x={cx - 23}
                        y={206 - h34 - 5}
                        text-anchor="middle"
                        fill="#475569"
                        font-size="9"
                        font-weight="700"
                      >
                        {intFmt.format(seg.actual2034K)}
                      </text>

                      <rect
                        x={cx + 4}
                        y={206 - h35}
                        width="38"
                        height={h35}
                        rx="4"
                        fill="#1755fb"
                      />
                      <text
                        x={cx + 23}
                        y={206 - h35 - 5}
                        text-anchor="middle"
                        fill="#1755fb"
                        font-size="9"
                        font-weight="800"
                      >
                        {intFmt.format(seg.projected2035K)}
                      </text>

                      <rect
                        x={cx - 24}
                        y={topY - 29}
                        width="48"
                        height="16"
                        rx="8"
                        fill="#eef3ff"
                      />
                      <text
                        x={cx}
                        y={topY - 18}
                        text-anchor="middle"
                        fill="#0f3bb5"
                        font-size="9.5"
                        font-weight="800"
                      >
                        +{seg.growthPct.toFixed(1)}%
                      </text>

                      <text
                        x={cx}
                        y="227"
                        text-anchor="middle"
                        fill="#334155"
                        font-size="11"
                        font-weight="700"
                      >
                        {seg.segment}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* 2. Plant Utilization (% of Capacity, 2034) */}
          <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-8">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 class="text-lg font-extrabold text-ink-primary">
                    Plant Utilization — Digby Products (% of Capacity, 2034)
                  </h3>
                  <p class="mt-0.5 text-xs text-ink-muted">
                    All 8 lines operated above 100% first-shift capacity; Dune (198%) and Dell (179%) stocked out.
                  </p>
                </div>
                <span class="rounded-full bg-rose-50 px-2.5 py-0.5 text-[11px] font-extrabold text-rose-700">
                  Red dashed line: 100% 1st-shift capacity
                </span>
              </div>

              <div class="tabular-nums relative mt-5 space-y-3">
                {/* 100% capacity marker aligned to 50% of 200% bar track */}
                <div
                  class="pointer-events-none absolute top-0 bottom-0 left-[calc(4.5rem+(100%-7.5rem)*0.5)] z-10 border-l-2 border-dashed border-rose-500/80"
                  aria-hidden="true"
                />
                {props.plantUtilization.map((row) => (
                  <div key={row.product} class="flex items-center gap-3 text-xs">
                    <span class="w-16 shrink-0 font-extrabold text-ink-primary">{row.product}</span>
                    <div class="relative h-6 flex-1 overflow-hidden rounded-md bg-slate-100">
                      <div
                        class={`h-full rounded-md ${
                          row.stockedOut ? 'bg-brand-primary' : 'bg-blue-400'
                        }`}
                        style={{ width: `${Math.min(100, (row.utilizationPct / 200) * 100)}%` }}
                      />
                    </div>
                    <span
                      class={`w-12 shrink-0 text-right font-extrabold ${
                        row.stockedOut ? 'text-brand-primary' : 'text-ink-secondary'
                      }`}
                    >
                      {row.utilizationPct}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stockout Capacity Expansion Callouts */}
            <div class="flex flex-col justify-between gap-4 lg:col-span-4">
              {props.plantUtilization
                .filter((r) => r.stockedOut)
                .map((item) => (
                  <div
                    key={item.product}
                    class="flex-1 rounded-2xl border border-brand-primary/20 bg-brand-tint p-6 flex flex-col justify-center"
                  >
                    <span class="inline-block w-fit rounded-full bg-brand-primary px-2.5 py-0.5 text-[11px] font-extrabold text-white uppercase">
                      Stocked Out • Priority Expansion
                    </span>
                    <p class="tabular-nums mt-3 text-3xl font-extrabold text-brand-primary">
                      {item.product} {item.utilizationPct}%
                    </p>
                    <p class="tabular-nums mt-1.5 text-sm font-semibold text-ink-secondary">
                      Planned capacity:{' '}
                      <strong class="text-ink-primary">
                        {item.nextRoundCapacity ? intFmt.format(item.nextRoundCapacity) : '—'}
                      </strong>{' '}
                      next round
                    </p>
                  </div>
                ))}
            </div>
          </div>

          {/* 3. Debt Profile & Financial Leverage */}
          <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 class="text-lg font-extrabold text-ink-primary">
                    Debt Profile — Bonds Outstanding
                  </h3>
                  <p class="mt-0.5 text-xs text-ink-muted">
                    Four fixed-rate long-term series totaling {props.debtProfile.totalBondsM} ({props.debtProfile.creditRating}).
                  </p>
                </div>
                <span class="tabular-nums rounded-full bg-brand-tint px-3 py-1 text-xs font-extrabold text-brand-primary">
                  {props.debtProfile.totalBondsM} • {props.debtProfile.creditRating}
                </span>
              </div>

              <svg
                viewBox="0 0 520 200"
                class="mt-4 w-full"
                role="img"
                aria-label="Bar chart of Digby bonds outstanding totaling $175.1M: 12.6S2040 ($30.6M, 13.8% yield), 12.8S2041 ($32.5M, 14.0% yield), 13.2S2042 ($46.5M, 14.3% yield), 13.6S2043 ($65.5M, 14.5% yield)"
              >
                {[0, 20, 40, 60, 70].map((tick) => {
                  const y = 166 - (tick / 75) * 134;
                  return (
                    <g key={tick}>
                      <line x1="42" y1={y} x2="504" y2={y} stroke="#e2e8f0" stroke-width="1" />
                      <text
                        x="34"
                        y={y + 3.5}
                        text-anchor="end"
                        fill="#64748b"
                        font-size="9.5"
                        font-weight="600"
                      >
                        ${tick}M
                      </text>
                    </g>
                  );
                })}
                {props.debtProfile.tranches.map((bond, idx) => {
                  const cx = 104 + idx * 112;
                  const h = (bond.amountM / 75) * 134;
                  const topY = 166 - h;
                  return (
                    <g key={bond.series}>
                      <rect
                        x={cx - 34}
                        y={topY}
                        width="68"
                        height={h}
                        rx="5"
                        fill={bond.color}
                      />
                      <text
                        x={cx}
                        y={topY - 15}
                        text-anchor="middle"
                        fill="#0f172a"
                        font-size="10.5"
                        font-weight="800"
                      >
                        ${bond.amountM.toFixed(1)}M
                      </text>
                      <text
                        x={cx}
                        y={topY - 4}
                        text-anchor="middle"
                        fill="#1755fb"
                        font-size="9"
                        font-weight="700"
                      >
                        yield {bond.yieldPct.toFixed(1)}%
                      </text>
                      <text
                        x={cx}
                        y="185"
                        text-anchor="middle"
                        fill="#334155"
                        font-size="10.5"
                        font-weight="700"
                      >
                        {bond.series}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Financial Leverage Gauge */}
            <div class="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-5">
              <div>
                <h3 class="text-lg font-extrabold text-ink-primary">
                  Financial Leverage (Assets / Equity)
                </h3>
                <p class="mt-0.5 text-xs text-ink-muted">
                  Actual leverage sits comfortably near the conservative lower bound of the 1.80–2.80 target band.
                </p>
              </div>

              <div class="tabular-nums my-6 rounded-xl border border-brand-primary/15 bg-brand-tint/60 p-5">
                <div class="flex items-baseline justify-between">
                  <span class="text-xs font-extrabold tracking-wide text-brand-dark uppercase">
                    Actual FY 2034
                  </span>
                  <span class="text-3xl font-extrabold text-brand-primary">
                    {props.debtProfile.leverageActual.toFixed(2)}×
                  </span>
                </div>

                {/* Gauge Track */}
                <div class="relative mt-6 h-5 w-full rounded-full bg-slate-200">
                  {/* Target 1.80 - 2.80 zone */}
                  <div
                    class="absolute top-0 bottom-0 rounded-full bg-brand-primary/25 border border-brand-primary/40"
                    style={{
                      left: `${levToPct(props.debtProfile.leverageTargetMin)}%`,
                      width: `${levToPct(props.debtProfile.leverageTargetMax) - levToPct(props.debtProfile.leverageTargetMin)}%`,
                    }}
                  />
                  {/* Actual marker */}
                  <div
                    class="absolute top-1/2 h-6 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-primary shadow-sm ring-2 ring-white"
                    style={{ left: `${levToPct(props.debtProfile.leverageActual)}%` }}
                    title={`Actual leverage: ${props.debtProfile.leverageActual}`}
                  />
                </div>

                <div class="mt-2 flex justify-between text-[11px] font-bold text-ink-muted">
                  <span>1.0</span>
                  <span>1.5</span>
                  <span>2.0</span>
                  <span>2.5</span>
                  <span>3.0</span>
                  <span>3.5</span>
                  <span>4.0</span>
                </div>
                <p class="mt-3 text-center text-xs font-bold text-brand-dark">
                  Target range: {props.debtProfile.leverageTargetMin.toFixed(2)}–
                  {props.debtProfile.leverageTargetMax.toFixed(2)}
                </p>
              </div>
            </div>
          </div>

          {/* 4. Strategic Roadmap for 2035 */}
          <div class="rounded-2xl border border-brand-primary/20 bg-brand-tint/70 p-6">
            <h3 class="text-lg font-extrabold text-ink-primary">Strategic Roadmap for 2035</h3>
            <div class="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              {props.strategicRoadmap.map((step) => (
                <div
                  key={step.step}
                  class="flex items-start gap-3.5 rounded-xl border border-brand-primary/15 bg-white p-4 shadow-xs"
                >
                  <span class="tabular-nums flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-primary text-sm font-extrabold text-white">
                    {step.step}
                  </span>
                  <div>
                    <h4 class="text-sm font-extrabold text-ink-primary">{step.title}</h4>
                    <p class="mt-1 text-xs leading-relaxed text-ink-secondary">{step.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
