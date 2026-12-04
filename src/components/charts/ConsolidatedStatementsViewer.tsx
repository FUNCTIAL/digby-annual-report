import { useMemo, useState } from 'preact/hooks';
import type { FinancialStatementRow } from '@data/types';

interface Props {
  balanceSheet: FinancialStatementRow[];
  incomeStatement: FinancialStatementRow[];
  cashFlow: FinancialStatementRow[];
}

type StatementTab = 'balance-sheet' | 'income-statement' | 'cash-flow' | 'all';

const intFmt = new Intl.NumberFormat('en-US');

function formatAccounting(value: number | null): string {
  if (value === null) return '';
  if (value === 0) return '–';
  if (value < 0) return `(${intFmt.format(Math.abs(value))})`;
  return intFmt.format(value);
}

function formatYoY(fy34: number | null, fy33: number | null): string {
  if (fy34 === null || fy33 === null) return '';
  if (fy34 === 0 && fy33 === 0) return '–';
  const diff = fy34 - fy33;
  const sign = diff > 0 ? '+' : diff < 0 ? '−' : '';
  const absFormatted = intFmt.format(Math.abs(diff));
  if (fy33 !== 0) {
    const pct = (diff / Math.abs(fy33)) * 100;
    const pctSign = pct > 0 ? '+' : '';
    return `${sign}${absFormatted} (${pctSign}${pct.toFixed(1)}%)`;
  }
  return `${sign}${absFormatted}`;
}

interface StatementTableProps {
  title: string;
  subtitle: string;
  rows: FinancialStatementRow[];
  hasPctColumns: boolean;
  showYoY: boolean;
  query: string;
}

function StatementTable({
  title,
  subtitle,
  rows,
  hasPctColumns,
  showYoY,
  query,
}: StatementTableProps) {
  const filteredRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter(
      (r) => r.rowType === 'section' || r.label.toLowerCase().includes(q),
    );
  }, [rows, query]);

  const dataRowCount = filteredRows.filter((r) => r.rowType !== 'section').length;

  return (
    <div class="print-avoid-break overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
      <div class="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 bg-surface-alt px-5 py-4">
        <div>
          <h4 class="text-base font-extrabold text-brand-primary sm:text-lg">{title}</h4>
          <p class="text-xs text-ink-muted">{subtitle}</p>
        </div>
        <span class="text-[11px] font-bold tracking-wide text-ink-muted uppercase">
          In thousands of $
        </span>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full min-w-[560px] border-collapse text-left text-xs sm:text-sm">
          <thead>
            <tr class="border-b-2 border-slate-300 bg-white text-[11px] font-extrabold tracking-wide text-ink-muted uppercase">
              <th scope="col" class="px-5 py-3">
                Line Item
              </th>
              <th scope="col" class="bg-brand-tint/60 px-4 py-3 text-right text-brand-dark">
                31 Dec 2034
              </th>
              {hasPctColumns && (
                <th scope="col" class="px-3 py-3 text-right">
                  in %
                </th>
              )}
              <th scope="col" class="px-4 py-3 text-right">
                31 Dec 2033
              </th>
              {hasPctColumns && (
                <th scope="col" class="px-3 py-3 text-right">
                  in %
                </th>
              )}
              {showYoY && (
                <th scope="col" class="px-4 py-3 text-right text-brand-primary">
                  YoY Change
                </th>
              )}
            </tr>
          </thead>
          <tbody class="tabular-nums divide-y divide-slate-100">
            {dataRowCount === 0 ? (
              <tr>
                <td
                  colSpan={2 + (hasPctColumns ? 2 : 0) + (showYoY ? 1 : 0) + 1}
                  class="px-5 py-6 text-center text-xs text-ink-muted"
                >
                  No line items match “{query}”.
                </td>
              </tr>
            ) : (
              filteredRows.map((row) => {
                if (row.rowType === 'section') {
                  return (
                    <tr key={row.id} class="bg-slate-50/70">
                      <th
                        scope="colgroup"
                        colSpan={2 + (hasPctColumns ? 2 : 0) + (showYoY ? 1 : 0) + 1}
                        class="px-5 pt-4 pb-2 text-xs font-extrabold tracking-wide text-brand-primary uppercase"
                      >
                        {row.label}
                      </th>
                    </tr>
                  );
                }

                const isTotal = row.rowType === 'total';
                const isSubtotal = row.rowType === 'subtotal';
                const diff =
                  row.fy2034K !== null && row.fy2033K !== null
                    ? row.fy2034K - row.fy2033K
                    : 0;

                return (
                  <tr
                    key={row.id}
                    class={`transition-colors ${
                      isTotal
                        ? 'border-t-2 border-b-4 border-double border-slate-900 bg-brand-tint/50 font-extrabold text-ink-primary'
                        : isSubtotal
                          ? 'border-t border-slate-300 bg-slate-50/80 font-bold text-ink-primary'
                          : 'hover:bg-slate-50 text-ink-secondary'
                    }`}
                  >
                    <td class={`px-5 py-2.5 ${row.indent ? 'pl-8 sm:pl-9' : ''}`}>
                      {row.label}
                    </td>
                    <td
                      class={`bg-brand-tint/35 px-4 py-2.5 text-right ${
                        isTotal
                          ? 'font-extrabold text-brand-primary'
                          : isSubtotal
                            ? 'font-bold text-ink-primary'
                            : 'font-semibold text-ink-primary'
                      }`}
                    >
                      {formatAccounting(row.fy2034K)}
                    </td>
                    {hasPctColumns && (
                      <td class="px-3 py-2.5 text-right text-xs text-ink-muted">
                        {row.fy2034Pct ?? ''}
                      </td>
                    )}
                    <td class="px-4 py-2.5 text-right text-ink-secondary">
                      {formatAccounting(row.fy2033K)}
                    </td>
                    {hasPctColumns && (
                      <td class="px-3 py-2.5 text-right text-xs text-ink-muted">
                        {row.fy2033Pct ?? ''}
                      </td>
                    )}
                    {showYoY && (
                      <td
                        class={`px-4 py-2.5 text-right text-xs font-semibold ${
                          diff > 0
                            ? 'text-brand-primary'
                            : diff < 0
                              ? 'text-ink-muted'
                              : 'text-slate-400'
                        }`}
                      >
                        {formatYoY(row.fy2034K, row.fy2033K)}
                      </td>
                    )}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function ConsolidatedStatementsViewer({
  balanceSheet,
  incomeStatement,
  cashFlow,
}: Props) {
  const [activeTab, setActiveTab] = useState<StatementTab>('balance-sheet');
  const [query, setQuery] = useState('');
  const [showYoY, setShowYoY] = useState(true);

  const tabs: { id: StatementTab; label: string }[] = [
    { id: 'balance-sheet', label: 'Balance Sheet' },
    { id: 'income-statement', label: 'Income Statement' },
    { id: 'cash-flow', label: 'Cash Flow Statement' },
    { id: 'all', label: 'All Statements' },
  ];

  return (
    <div class="space-y-5">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h3 class="text-2xl font-extrabold text-ink-primary">
            Consolidated Financial Statements
          </h3>
          <p class="mt-1 text-sm text-ink-muted">
            Audited comparative schedules as of and for the fiscal years ended 31 December 2034 and 31 December 2033 (in thousands of $).
          </p>
        </div>
      </div>

      {/* Controls Bar */}
      <div class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-xs">
        <div
          class="flex flex-wrap gap-1.5"
          role="tablist"
          aria-label="Consolidated financial statement selector"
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
                class={`rounded-xl px-3.5 py-2 text-xs font-extrabold transition-colors ${
                  isActive
                    ? 'bg-brand-primary text-white shadow-xs'
                    : 'text-ink-secondary hover:bg-brand-tint hover:text-brand-primary'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div class="flex flex-wrap items-center gap-3">
          <label class="inline-flex cursor-pointer items-center gap-2 text-xs font-bold text-ink-secondary">
            <input
              type="checkbox"
              checked={showYoY}
              onChange={(e) => setShowYoY((e.target as HTMLInputElement).checked)}
              class="h-4 w-4 rounded border-slate-300 text-brand-primary focus:ring-brand-primary"
            />
            Show YoY Variance
          </label>

          <div class="relative">
            <label for="statement-search" class="sr-only">
              Filter financial statement line items
            </label>
            <input
              id="statement-search"
              type="search"
              value={query}
              onInput={(e) => setQuery((e.target as HTMLInputElement).value)}
              placeholder="Filter line items…"
              class="w-48 rounded-xl border border-slate-200 bg-surface-alt px-3 py-1.5 text-xs font-medium text-ink-primary placeholder:text-ink-muted focus:border-brand-primary focus:bg-white focus:outline-none sm:w-56"
            />
          </div>
        </div>
      </div>

      {/* Statements Display */}
      <div class="space-y-6">
        {(activeTab === 'balance-sheet' || activeTab === 'all') && (
          <StatementTable
            title="Consolidated Balance Sheet"
            subtitle="Assets, liabilities, and shareholders' equity as of 31 December 2034 and 2033"
            rows={balanceSheet}
            hasPctColumns={true}
            showYoY={showYoY}
            query={query}
          />
        )}

        {(activeTab === 'income-statement' || activeTab === 'all') && (
          <StatementTable
            title="Consolidated Income Statement"
            subtitle="Revenue, variable and period costs, operating profit, and net profit for FY 2034 and FY 2033"
            rows={incomeStatement}
            hasPctColumns={true}
            showYoY={showYoY}
            query={query}
          />
        )}

        {(activeTab === 'cash-flow' || activeTab === 'all') && (
          <StatementTable
            title="Consolidated Cash Flow Statement"
            subtitle="Operating, investing, and financing cash flows reconciling opening and closing cash positions"
            rows={cashFlow}
            hasPctColumns={false}
            showYoY={showYoY}
            query={query}
          />
        )}
      </div>
    </div>
  );
}
