import { useMemo, useState } from 'preact/hooks';
import type {
  CompetitorRow,
  FinancialDisclosureItem,
  SensorProduct,
} from '@data/types';

interface PortfolioTotal {
  forecastK: number;
  actualSoldK: number;
  mapePct: number;
  contributionMarginPct: number;
  plantUtilizationPct: number;
  endingInvK: number;
  endingInvYoy: string;
}

type Props =
  | {
      mode: 'competitive';
      competitors: CompetitorRow[];
    }
  | {
      mode: 'portfolio';
      products: SensorProduct[];
    }
  | {
      mode: 'forecasting';
      products: SensorProduct[];
      portfolioTotal: PortfolioTotal;
    }
  | {
      mode: 'disclosures';
      disclosures: FinancialDisclosureItem[];
    };

type SortDir = 'asc' | 'desc';

const SEGMENTS = ['All', 'Traditional', 'Low End', 'High End', 'Performance', 'Size'] as const;
const DISCLOSURE_CATEGORIES = [
  'All',
  'Profitability',
  'Capital & Cash',
  'Commercial & R&D',
  'Workforce & Efficiency',
] as const;

export default function ReportDataTable(props: Props) {
  const [filter, setFilter] = useState<string>('All');
  const [sortKey, setSortKey] = useState<string>('');
  const [sortDir, setSortDir] = useState<SortDir>('desc');

  const toggleSort = (key: string) => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === 'desc' ? 'asc' : 'desc'));
    } else {
      setSortKey(key);
      setSortDir('desc');
    }
  };

  const sortIndicator = (key: string) => {
    if (sortKey !== key) return '↕';
    return sortDir === 'desc' ? '↓' : '↑';
  };

  const ariaSort = (key: string): 'ascending' | 'descending' | 'none' => {
    if (sortKey !== key) return 'none';
    return sortDir === 'asc' ? 'ascending' : 'descending';
  };

  const sortedCompetitors = useMemo(() => {
    if (props.mode !== 'competitive') return [];
    if (!sortKey) return props.competitors;
    return [...props.competitors].sort((a, b) => {
      const av = a[sortKey as keyof CompetitorRow];
      const bv = b[sortKey as keyof CompetitorRow];
      const diff =
        typeof av === 'number' && typeof bv === 'number'
          ? av - bv
          : String(av).localeCompare(String(bv));
      return sortDir === 'asc' ? diff : -diff;
    });
  }, [props, sortKey, sortDir]);

  const filteredProducts = useMemo(() => {
    if (props.mode !== 'portfolio' && props.mode !== 'forecasting') return [];
    const list = props.products.filter(
      (p) => filter === 'All' || p.primarySegment === filter,
    );
    if (!sortKey) return list;
    return [...list].sort((a, b) => {
      const av = a[sortKey as keyof SensorProduct];
      const bv = b[sortKey as keyof SensorProduct];
      const diff =
        typeof av === 'number' && typeof bv === 'number'
          ? av - bv
          : String(av).localeCompare(String(bv));
      return sortDir === 'asc' ? diff : -diff;
    });
  }, [props, filter, sortKey, sortDir]);

  const filteredDisclosures = useMemo(() => {
    if (props.mode !== 'disclosures') return [];
    return props.disclosures.filter(
      (d) => filter === 'All' || d.category === filter,
    );
  }, [props, filter]);

  const headerMeta =
    props.mode === 'competitive'
      ? {
          title: 'FY 2034 Competitive Landscape Benchmark',
          subtitle: 'Click any column header to sort across all six industry competitors.',
          badge: '6 Firms',
        }
      : props.mode === 'portfolio'
        ? {
            title: 'Product Portfolio Technical Specifications',
            subtitle: 'Filter by segment or sort by performance, reliability, pricing, and market share.',
            badge: '8 Sensors',
          }
        : props.mode === 'forecasting'
          ? {
              title: 'Forecasting Precision & Inventory Control',
              subtitle: 'Unit demand accuracy (APE), contribution margin, plant utilization, and year-end stock by line.',
              badge: '8 Lines',
            }
          : {
              title: 'Key Financial & Operational Disclosures',
              subtitle: 'Audited FY 2034 vs. FY 2033 headline metrics across profitability, capital, R&D, and workforce.',
              badge: `${filteredDisclosures.length} Metrics`,
            };

  return (
    <div class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
      {/* Header & Optional Filter Chips */}
      <div class="border-b border-slate-200 px-5 py-4 sm:px-6">
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h4 class="text-base font-extrabold text-ink-primary sm:text-lg">
              {headerMeta.title}
            </h4>
            <p class="mt-0.5 text-xs text-ink-muted">{headerMeta.subtitle}</p>
          </div>
          <span class="tabular-nums rounded-full bg-brand-tint px-3 py-1 text-xs font-extrabold text-brand-primary">
            {headerMeta.badge}
          </span>
        </div>

        {(props.mode === 'portfolio' || props.mode === 'forecasting') && (
          <div class="mt-3.5 flex flex-wrap gap-1.5" role="group" aria-label="Filter by market segment">
            {SEGMENTS.map((seg) => (
              <button
                key={seg}
                type="button"
                onClick={() => setFilter(seg)}
                class={`inline-flex items-center whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                  filter === seg
                    ? 'bg-brand-primary text-white'
                    : 'bg-brand-tint text-brand-dark hover:bg-brand-tint-strong'
                }`}
              >
                {seg}
              </button>
            ))}
          </div>
        )}

        {props.mode === 'disclosures' && (
          <div class="mt-3.5 flex flex-wrap gap-1.5" role="group" aria-label="Filter by disclosure category">
            {DISCLOSURE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                class={`inline-flex items-center whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                  filter === cat
                    ? 'bg-brand-primary text-white'
                    : 'bg-brand-tint text-brand-dark hover:bg-brand-tint-strong'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Responsive Table Body */}
      <div class="table-scroll overflow-x-auto">
        {props.mode === 'competitive' && (
          <table
            class="tabular-nums w-full min-w-[640px] border-collapse text-left text-sm"
            aria-label="FY 2034 Competitive Landscape Financial Benchmark"
          >
            <thead>
              <tr class="bg-brand-primary text-xs font-bold tracking-wide text-white uppercase">
                <th scope="col" class="px-5 py-3.5" aria-sort={ariaSort('company')}>
                  <button
                    type="button"
                    onClick={() => toggleSort('company')}
                    class="inline-flex items-center gap-1 hover:underline"
                  >
                    Company <span>{sortIndicator('company')}</span>
                  </button>
                </th>
                <th
                  scope="col"
                  class="px-5 py-3.5 text-right"
                  aria-sort={ariaSort('dollarMarketShare')}
                >
                  <button
                    type="button"
                    onClick={() => toggleSort('dollarMarketShare')}
                    class="inline-flex items-center gap-1 hover:underline"
                  >
                    Dollar Market Share <span>{sortIndicator('dollarMarketShare')}</span>
                  </button>
                </th>
                <th scope="col" class="px-5 py-3.5 text-right" aria-sort={ariaSort('revenueM')}>
                  <button
                    type="button"
                    onClick={() => toggleSort('revenueM')}
                    class="inline-flex items-center gap-1 hover:underline"
                  >
                    Revenue <span>{sortIndicator('revenueM')}</span>
                  </button>
                </th>
                <th
                  scope="col"
                  class="px-5 py-3.5 text-right"
                  aria-sort={ariaSort('closingStockPrice')}
                >
                  <button
                    type="button"
                    onClick={() => toggleSort('closingStockPrice')}
                    class="inline-flex items-center gap-1 hover:underline"
                  >
                    Closing Stock Price <span>{sortIndicator('closingStockPrice')}</span>
                  </button>
                </th>
                <th scope="col" class="px-5 py-3.5 text-right" aria-sort={ariaSort('dilutedEps')}>
                  <button
                    type="button"
                    onClick={() => toggleSort('dilutedEps')}
                    class="inline-flex items-center gap-1 hover:underline"
                  >
                    Diluted EPS <span>{sortIndicator('dilutedEps')}</span>
                  </button>
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200">
              {sortedCompetitors.map((row) => (
                <tr
                  key={row.company}
                  class={
                    row.isDigby
                      ? 'bg-brand-tint font-extrabold text-brand-dark'
                      : 'bg-white hover:bg-surface-alt'
                  }
                >
                  <td class="px-5 py-3.5">
                    <span class="inline-flex items-center gap-2">
                      <span>{row.company}</span>
                      {row.isDigby && (
                        <span class="rounded-full bg-brand-primary px-2 py-0.5 text-[10px] font-extrabold text-white">
                          #1 Leader
                        </span>
                      )}
                    </span>
                  </td>
                  <td class="px-5 py-3.5 text-right">{row.dollarMarketShare.toFixed(2)}%</td>
                  <td class="px-5 py-3.5 text-right">${row.revenueM.toFixed(2)}M</td>
                  <td class="px-5 py-3.5 text-right">${row.closingStockPrice.toFixed(2)}</td>
                  <td
                    class={`px-5 py-3.5 text-right ${row.dilutedEps < 0 ? 'text-rose-700' : ''}`}
                  >
                    {row.dilutedEps < 0
                      ? `($${Math.abs(row.dilutedEps).toFixed(2)})`
                      : `$${row.dilutedEps.toFixed(2)}`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {props.mode === 'portfolio' && (
          <table
            class="tabular-nums w-full min-w-[840px] border-collapse text-left text-sm"
            aria-label="FY 2034 Product Portfolio Technical Specifications"
          >
            <thead>
              <tr class="bg-brand-primary text-xs font-bold tracking-wide text-white uppercase">
                {[
                  { key: 'name', label: 'Product', align: 'left' },
                  { key: 'primarySegment', label: 'Segment', align: 'left' },
                  { key: 'pfmn', label: 'Pfmn', align: 'right' },
                  { key: 'size', label: 'Size', align: 'right' },
                  { key: 'mtbfHrs', label: 'MTBF (hrs)', align: 'right' },
                  { key: 'ageDec31', label: 'Age (Dec 31)', align: 'right' },
                  { key: 'listPrice', label: 'List Price', align: 'right' },
                  { key: 'satt', label: 'SATT', align: 'right' },
                  { key: 'cpos', label: 'CPOS', align: 'right' },
                  { key: 'survey', label: 'Survey', align: 'right' },
                  { key: 'segSharePct', label: 'Seg. Share', align: 'right' },
                ].map((col) => (
                  <th
                    key={col.key}
                    scope="col"
                    class={`px-4 py-3.5 ${col.align === 'right' ? 'text-right' : ''}`}
                    aria-sort={ariaSort(col.key)}
                  >
                    <button
                      type="button"
                      onClick={() => toggleSort(col.key)}
                      class="inline-flex items-center gap-1 hover:underline"
                    >
                      {col.label} <span>{sortIndicator(col.key)}</span>
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200">
              {filteredProducts.map((p) => (
                <tr key={p.name} class="bg-white hover:bg-brand-tint/40">
                  <td class="px-4 py-3 font-extrabold text-ink-primary">{p.name}</td>
                  <td class="px-4 py-3 text-ink-secondary">{p.primarySegment}</td>
                  <td class="px-4 py-3 text-right">{p.pfmn.toFixed(1)}</td>
                  <td class="px-4 py-3 text-right">{p.size.toFixed(1)}</td>
                  <td class="px-4 py-3 text-right">{p.mtbfHrs.toLocaleString()}</td>
                  <td class="px-4 py-3 text-right">{p.ageDec31.toFixed(2)}</td>
                  <td class="px-4 py-3 text-right font-semibold">${p.listPrice.toFixed(2)}</td>
                  <td class="px-4 py-3 text-right">{p.satt}</td>
                  <td class="px-4 py-3 text-right font-extrabold text-brand-primary">{p.cpos}</td>
                  <td class="px-4 py-3 text-right font-semibold">{p.survey}</td>
                  <td class="px-4 py-3 text-right font-extrabold text-ink-primary">
                    {p.segSharePct.toFixed(1)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {props.mode === 'forecasting' && (
          <table
            class="tabular-nums w-full min-w-[820px] border-collapse text-left text-sm"
            aria-label="FY 2034 Forecasting Precision and Inventory Control"
          >
            <thead>
              <tr class="bg-brand-primary text-xs font-bold tracking-wide text-white uppercase">
                {[
                  { key: 'name', label: 'Product', align: 'left' },
                  { key: 'primarySegment', label: 'Segment', align: 'left' },
                  { key: 'forecastK', label: 'Forecast (000s)', align: 'right' },
                  { key: 'actualSoldK', label: 'Actual Sold (000s)', align: 'right' },
                  { key: 'apePct', label: 'APE', align: 'right' },
                  { key: 'contributionMarginPct', label: 'Contr. Margin', align: 'right' },
                  { key: 'plantUtilizationPct', label: 'Plant Utiliz.', align: 'right' },
                  { key: 'endingInvK', label: 'Ending Inv. (000s)', align: 'right' },
                ].map((col) => (
                  <th
                    key={col.key}
                    scope="col"
                    class={`px-4 py-3.5 ${col.align === 'right' ? 'text-right' : ''}`}
                    aria-sort={ariaSort(col.key)}
                  >
                    <button
                      type="button"
                      onClick={() => toggleSort(col.key)}
                      class="inline-flex items-center gap-1 hover:underline"
                    >
                      {col.label} <span>{sortIndicator(col.key)}</span>
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200">
              {filteredProducts.map((p) => (
                <tr key={p.name} class="bg-white hover:bg-brand-tint/40">
                  <td class="px-4 py-3 font-extrabold text-ink-primary">{p.name}</td>
                  <td class="px-4 py-3 text-ink-secondary">{p.primarySegment}</td>
                  <td class="px-4 py-3 text-right">{p.forecastK.toLocaleString()}</td>
                  <td class="px-4 py-3 text-right font-bold">{p.actualSoldK.toLocaleString()}</td>
                  <td class="px-4 py-3 text-right">{p.apePct.toFixed(2)}%</td>
                  <td class="px-4 py-3 text-right font-bold text-brand-primary">
                    {p.contributionMarginPct}%
                  </td>
                  <td class="px-4 py-3 text-right font-semibold">{p.plantUtilizationPct}%</td>
                  <td class="px-4 py-3 text-right">
                    {p.stockout ? (
                      <span class="inline-flex items-center whitespace-nowrap rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-extrabold text-amber-900">
                        0 (Stockout)
                      </span>
                    ) : (
                      p.endingInvK.toLocaleString()
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr class="border-t-2 border-brand-primary bg-brand-tint font-extrabold text-brand-dark">
                <td class="px-4 py-3.5" colSpan={2}>
                  Portfolio Total
                </td>
                <td class="px-4 py-3.5 text-right">
                  {props.portfolioTotal.forecastK.toLocaleString()}
                </td>
                <td class="px-4 py-3.5 text-right">
                  {props.portfolioTotal.actualSoldK.toLocaleString()}
                </td>
                <td class="px-4 py-3.5 text-right">{props.portfolioTotal.mapePct.toFixed(2)}%</td>
                <td class="px-4 py-3.5 text-right">
                  {props.portfolioTotal.contributionMarginPct.toFixed(1)}%
                </td>
                <td class="px-4 py-3.5 text-right">
                  {props.portfolioTotal.plantUtilizationPct.toFixed(1)}%
                </td>
                <td class="px-4 py-3.5 text-right">
                  {props.portfolioTotal.endingInvK.toLocaleString()} (
                  {props.portfolioTotal.endingInvYoy})
                </td>
              </tr>
            </tfoot>
          </table>
        )}

        {props.mode === 'disclosures' && (
          <table
            class="tabular-nums w-full min-w-[700px] border-collapse text-left text-sm"
            aria-label="FY 2034 Disclosed Financial and Operational Metrics"
          >
            <thead>
              <tr class="bg-brand-primary text-xs font-bold tracking-wide text-white uppercase">
                <th scope="col" class="px-5 py-3.5 whitespace-nowrap">
                  Category
                </th>
                <th scope="col" class="px-5 py-3.5">
                  Metric
                </th>
                <th scope="col" class="px-5 py-3.5">
                  FY 2034 Reported
                </th>
                <th scope="col" class="px-5 py-3.5">
                  FY 2033 / Baseline
                </th>
                <th scope="col" class="px-5 py-3.5">
                  Change / Industry Rank
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200">
              {filteredDisclosures.map((item) => (
                <tr key={item.metric} class="bg-white hover:bg-brand-tint/40">
                  <td class="px-5 py-3 whitespace-nowrap">
                    <span class="inline-flex items-center whitespace-nowrap rounded-md bg-brand-tint px-2.5 py-0.5 text-[11px] font-bold text-brand-dark">
                      {item.category}
                    </span>
                  </td>
                  <td class="px-5 py-3 font-bold text-ink-primary">{item.metric}</td>
                  <td class="px-5 py-3 font-extrabold text-brand-primary">{item.fy2034}</td>
                  <td class="px-5 py-3 text-ink-secondary">{item.fy2033OrBaseline}</td>
                  <td class="px-5 py-3 font-semibold text-ink-primary">{item.changeOrRank}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
