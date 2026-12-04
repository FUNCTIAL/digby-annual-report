import { useMemo, useState } from "preact/hooks";
import type {
  CompetitorRow,
  FinancialDisclosureItem,
  SensorProduct,
} from "@data/types";

interface Props {
  competitors: CompetitorRow[];
  disclosures: FinancialDisclosureItem[];
  products: SensorProduct[];
  portfolioTotal: {
    forecastK: number;
    actualSoldK: number;
    mapePct: number;
    contributionMarginPct: number;
    plantUtilizationPct: number;
    endingInvK: number;
    endingInvYoy: string;
  };
}

type ActiveTab = "competitive" | "disclosures" | "portfolio" | "forecasting";
type SortDir = "asc" | "desc";

export default function FinancialDataExplorer({
  competitors,
  disclosures,
  products,
  portfolioTotal,
}: Props) {
  const [activeTab, setActiveTab] = useState<ActiveTab>("competitive");
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [sortKey, setSortKey] = useState<string>("");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  const handleTabChange = (tab: ActiveTab) => {
    setActiveTab(tab);
    setSearchQuery("");
    setCategoryFilter("All");
    setSortKey("");
    setSortDir("desc");
  };

  const toggleSort = (key: string) => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === "desc" ? "asc" : "desc"));
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  };

  const sortIndicator = (key: string) => {
    if (sortKey !== key) return "↕";
    return sortDir === "desc" ? "↓" : "↑";
  };

  const ariaSort = (key: string): "ascending" | "descending" | "none" => {
    if (sortKey !== key) return "none";
    return sortDir === "asc" ? "ascending" : "descending";
  };

  const filteredCompetitors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = competitors.filter(
      (c) => !q || c.company.toLowerCase().includes(q),
    );
    if (!sortKey) return list;
    return [...list].sort((a, b) => {
      const av = a[sortKey as keyof CompetitorRow];
      const bv = b[sortKey as keyof CompetitorRow];
      const diff =
        typeof av === "number" && typeof bv === "number"
          ? av - bv
          : String(av).localeCompare(String(bv));
      return sortDir === "asc" ? diff : -diff;
    });
  }, [competitors, searchQuery, sortKey, sortDir]);

  const filteredDisclosures = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return disclosures.filter((d) => {
      const catMatch =
        categoryFilter === "All" || d.category === categoryFilter;
      const textMatch =
        !q ||
        d.metric.toLowerCase().includes(q) ||
        d.fy2034.toLowerCase().includes(q) ||
        d.changeOrRank.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [disclosures, searchQuery, categoryFilter]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      const segMatch =
        categoryFilter === "All" || p.primarySegment === categoryFilter;
      const textMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.primarySegment.toLowerCase().includes(q);
      return segMatch && textMatch;
    });
    if (!sortKey) return list;
    return [...list].sort((a, b) => {
      const av = a[sortKey as keyof SensorProduct];
      const bv = b[sortKey as keyof SensorProduct];
      const diff =
        typeof av === "number" && typeof bv === "number"
          ? av - bv
          : String(av).localeCompare(String(bv));
      return sortDir === "asc" ? diff : -diff;
    });
  }, [products, searchQuery, categoryFilter, sortKey, sortDir]);

  const tabs: { id: ActiveTab; label: string; count: string }[] = [
    { id: "competitive", label: "Competitive Landscape", count: "6 Firms" },
    { id: "disclosures", label: "Financial Disclosures", count: "16 Metrics" },
    { id: "portfolio", label: "Product Portfolio Specs", count: "8 Sensors" },
    { id: "forecasting", label: "Forecasting & Inventory", count: "8 Lines" },
  ];

  return (
    <div class="rounded-2xl border border-slate-200 bg-white shadow-xs">
      {/* Tab Navigation */}
      <div class="border-b border-slate-200 p-4 sm:p-6">
        <div
          role="tablist"
          aria-label="Financial and operational data tables"
          class="flex flex-wrap gap-2"
        >
          {tabs.map((t) => {
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleTabChange(t.id)}
                class={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                  active
                    ? "bg-brand-primary text-white shadow-xs"
                    : "bg-surface-alt text-ink-secondary hover:bg-brand-tint hover:text-brand-primary"
                }`}
              >
                <span>{t.label}</span>
                <span
                  class={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-white text-ink-muted"
                  }`}
                >
                  {t.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search & Filter Toolbar */}
        <div class="mt-4 flex flex-wrap items-center justify-between gap-3">
          {/*<div class="relative min-w-[220px] flex-1 sm:max-w-xs">
            <label for="financial-table-search" class="sr-only">
              Filter table rows
            </label>
            <input
              id="financial-table-search"
              type="search"
              value={searchQuery}
              onInput={(e) =>
                setSearchQuery((e.target as HTMLInputElement).value)
              }
              placeholder="Search company, sensor, or metric..."
              class="w-full rounded-lg border border-slate-300 bg-white py-2 pr-3 pl-9 text-xs font-medium text-ink-primary placeholder:text-slate-400 focus:border-brand-primary focus:outline-none"
            />
            <svg
              class="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-slate-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </div>*/}

          {activeTab === "disclosures" && (
            <div class="flex flex-wrap gap-1.5">
              {[
                "All",
                "Profitability",
                "Capital & Cash",
                "Commercial & R&D",
                "Workforce & Efficiency",
              ].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  class={`inline-flex items-center whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                    categoryFilter === cat
                      ? "bg-brand-primary text-white"
                      : "bg-brand-tint text-brand-dark hover:bg-brand-tint-strong"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          {(activeTab === "portfolio" || activeTab === "forecasting") && (
            <div class="flex flex-wrap gap-1.5">
              {[
                "All",
                "Traditional",
                "Low End",
                "High End",
                "Performance",
                "Size",
              ].map((seg) => (
                <button
                  key={seg}
                  type="button"
                  onClick={() => setCategoryFilter(seg)}
                  class={`inline-flex items-center whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                    categoryFilter === seg
                      ? "bg-brand-primary text-white"
                      : "bg-brand-tint text-brand-dark hover:bg-brand-tint-strong"
                  }`}
                >
                  {seg}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Table Content Area */}
      <div class="table-scroll overflow-x-auto">
        {activeTab === "competitive" && (
          <table
            class="w-full min-w-[640px] border-collapse text-left text-sm"
            aria-label="FY 2034 Competitive Landscape Financial Benchmark"
          >
            <thead>
              <tr class="bg-brand-primary text-xs font-bold tracking-wide text-white uppercase">
                <th
                  scope="col"
                  class="px-5 py-3.5"
                  aria-sort={ariaSort("company")}
                >
                  <button
                    type="button"
                    onClick={() => toggleSort("company")}
                    class="inline-flex items-center gap-1 hover:underline"
                  >
                    Company <span>{sortIndicator("company")}</span>
                  </button>
                </th>
                <th
                  scope="col"
                  class="px-5 py-3.5 text-right"
                  aria-sort={ariaSort("dollarMarketShare")}
                >
                  <button
                    type="button"
                    onClick={() => toggleSort("dollarMarketShare")}
                    class="inline-flex items-center gap-1 hover:underline"
                  >
                    Dollar Market Share{" "}
                    <span>{sortIndicator("dollarMarketShare")}</span>
                  </button>
                </th>
                <th
                  scope="col"
                  class="px-5 py-3.5 text-right"
                  aria-sort={ariaSort("revenueM")}
                >
                  <button
                    type="button"
                    onClick={() => toggleSort("revenueM")}
                    class="inline-flex items-center gap-1 hover:underline"
                  >
                    Revenue <span>{sortIndicator("revenueM")}</span>
                  </button>
                </th>
                <th
                  scope="col"
                  class="px-5 py-3.5 text-right"
                  aria-sort={ariaSort("closingStockPrice")}
                >
                  <button
                    type="button"
                    onClick={() => toggleSort("closingStockPrice")}
                    class="inline-flex items-center gap-1 hover:underline"
                  >
                    Closing Stock Price{" "}
                    <span>{sortIndicator("closingStockPrice")}</span>
                  </button>
                </th>
                <th
                  scope="col"
                  class="px-5 py-3.5 text-right"
                  aria-sort={ariaSort("dilutedEps")}
                >
                  <button
                    type="button"
                    onClick={() => toggleSort("dilutedEps")}
                    class="inline-flex items-center gap-1 hover:underline"
                  >
                    Diluted EPS <span>{sortIndicator("dilutedEps")}</span>
                  </button>
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200">
              {filteredCompetitors.map((row) => (
                <tr
                  key={row.company}
                  class={
                    row.isDigby
                      ? "bg-brand-tint font-extrabold text-brand-dark"
                      : "bg-white hover:bg-surface-alt"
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
                  <td class="px-5 py-3.5 text-right">
                    {row.dollarMarketShare.toFixed(2)}%
                  </td>
                  <td class="px-5 py-3.5 text-right">
                    ${row.revenueM.toFixed(2)}M
                  </td>
                  <td class="px-5 py-3.5 text-right">
                    ${row.closingStockPrice.toFixed(2)}
                  </td>
                  <td
                    class={`px-5 py-3.5 text-right ${row.dilutedEps < 0 ? "text-rose-700" : ""}`}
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

        {activeTab === "disclosures" && (
          <table
            class="w-full min-w-[700px] border-collapse text-left text-sm"
            aria-label="FY 2034 Disclosed Financial and Capital Metrics"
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
                  <td class="px-5 py-3 font-bold text-ink-primary">
                    {item.metric}
                  </td>
                  <td class="px-5 py-3 font-extrabold text-brand-primary">
                    {item.fy2034}
                  </td>
                  <td class="px-5 py-3 text-ink-secondary">
                    {item.fy2033OrBaseline}
                  </td>
                  <td class="px-5 py-3 font-semibold text-ink-primary">
                    {item.changeOrRank}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {activeTab === "portfolio" && (
          <table
            class="w-full min-w-[840px] border-collapse text-left text-sm"
            aria-label="FY 2034 Product Portfolio Technical Specifications"
          >
            <thead>
              <tr class="bg-brand-primary text-xs font-bold tracking-wide text-white uppercase">
                {[
                  { key: "name", label: "Product", align: "left" },
                  { key: "primarySegment", label: "Segment", align: "left" },
                  { key: "pfmn", label: "Pfmn", align: "right" },
                  { key: "size", label: "Size", align: "right" },
                  { key: "mtbfHrs", label: "MTBF (hrs)", align: "right" },
                  { key: "ageDec31", label: "Age (Dec 31)", align: "right" },
                  { key: "listPrice", label: "List Price", align: "right" },
                  { key: "satt", label: "SATT", align: "right" },
                  { key: "cpos", label: "CPOS", align: "right" },
                  { key: "survey", label: "Survey", align: "right" },
                  { key: "segSharePct", label: "Seg. Share", align: "right" },
                ].map((col) => (
                  <th
                    key={col.key}
                    scope="col"
                    class={`px-4 py-3.5 ${col.align === "right" ? "text-right" : ""}`}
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
                  <td class="px-4 py-3 font-extrabold text-ink-primary">
                    {p.name}
                  </td>
                  <td class="px-4 py-3 text-ink-secondary">
                    {p.primarySegment}
                  </td>
                  <td class="px-4 py-3 text-right">{p.pfmn.toFixed(1)}</td>
                  <td class="px-4 py-3 text-right">{p.size.toFixed(1)}</td>
                  <td class="px-4 py-3 text-right">
                    {p.mtbfHrs.toLocaleString()}
                  </td>
                  <td class="px-4 py-3 text-right">{p.ageDec31.toFixed(2)}</td>
                  <td class="px-4 py-3 text-right font-semibold">
                    ${p.listPrice.toFixed(2)}
                  </td>
                  <td class="px-4 py-3 text-right">{p.satt}</td>
                  <td class="px-4 py-3 text-right font-extrabold text-brand-primary">
                    {p.cpos}
                  </td>
                  <td class="px-4 py-3 text-right font-semibold">{p.survey}</td>
                  <td class="px-4 py-3 text-right font-extrabold text-ink-primary">
                    {p.segSharePct.toFixed(1)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {activeTab === "forecasting" && (
          <table
            class="w-full min-w-[820px] border-collapse text-left text-sm"
            aria-label="FY 2034 Forecasting Precision and Inventory Control"
          >
            <thead>
              <tr class="bg-brand-primary text-xs font-bold tracking-wide text-white uppercase">
                {[
                  { key: "name", label: "Product", align: "left" },
                  { key: "primarySegment", label: "Segment", align: "left" },
                  {
                    key: "forecastK",
                    label: "Forecast (000s)",
                    align: "right",
                  },
                  {
                    key: "actualSoldK",
                    label: "Actual Sold (000s)",
                    align: "right",
                  },
                  { key: "apePct", label: "APE", align: "right" },
                  {
                    key: "contributionMarginPct",
                    label: "Contr. Margin",
                    align: "right",
                  },
                  {
                    key: "plantUtilizationPct",
                    label: "Plant Utiliz.",
                    align: "right",
                  },
                  {
                    key: "endingInvK",
                    label: "Ending Inv. (000s)",
                    align: "right",
                  },
                ].map((col) => (
                  <th
                    key={col.key}
                    scope="col"
                    class={`px-4 py-3.5 ${col.align === "right" ? "text-right" : ""}`}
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
                  <td class="px-4 py-3 font-extrabold text-ink-primary">
                    {p.name}
                  </td>
                  <td class="px-4 py-3 text-ink-secondary">
                    {p.primarySegment}
                  </td>
                  <td class="px-4 py-3 text-right">
                    {p.forecastK.toLocaleString()}
                  </td>
                  <td class="px-4 py-3 text-right font-bold">
                    {p.actualSoldK.toLocaleString()}
                  </td>
                  <td class="px-4 py-3 text-right">{p.apePct.toFixed(2)}%</td>
                  <td class="px-4 py-3 text-right font-bold text-brand-primary">
                    {p.contributionMarginPct}%
                  </td>
                  <td class="px-4 py-3 text-right font-semibold">
                    {p.plantUtilizationPct}%
                  </td>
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
                  {portfolioTotal.forecastK.toLocaleString()}
                </td>
                <td class="px-4 py-3.5 text-right">
                  {portfolioTotal.actualSoldK.toLocaleString()}
                </td>
                <td class="px-4 py-3.5 text-right">
                  {portfolioTotal.mapePct.toFixed(2)}%
                </td>
                <td class="px-4 py-3.5 text-right">
                  {portfolioTotal.contributionMarginPct.toFixed(1)}%
                </td>
                <td class="px-4 py-3.5 text-right">
                  {portfolioTotal.plantUtilizationPct.toFixed(1)}%
                </td>
                <td class="px-4 py-3.5 text-right">
                  {portfolioTotal.endingInvK.toLocaleString()} (
                  {portfolioTotal.endingInvYoy})
                </td>
              </tr>
            </tfoot>
          </table>
        )}
      </div>

      {/* Table Footnote */}
    </div>
  );
}
