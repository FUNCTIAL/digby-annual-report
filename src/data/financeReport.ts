import type {
  BalanceSheetStackItem,
  BondTranche,
  CapitalReturnItem,
  ComparativeBarMetric,
  FinanceKpiCard,
  FinancialStatementRow,
  PlantUtilizationRow,
  RevenueAllocationSlice,
  SegmentDemandOutlook,
  StrategicRoadmapStep,
} from './types';

export const FINANCE_REPORT_HEADER = {
  eyebrow: 'Finance, Capital Strategy & Financial Statements • FY 2034 vs FY 2033',
  title: '2034 Financial Performance & Consolidated Statements',
  subtitle:
    'Complete FY 2034 vs. FY 2033 income statement analytics, balance sheet & cash flow bridge, capital returns, 2035 demand & capacity outlook, debt profile, and audited consolidated financial statements.',
} as const;

export const FINANCE_KPIS: FinanceKpiCard[] = [
  {
    id: 'sales',
    value: '$536.8M',
    label: 'Sales',
    delta: '+18.6% YoY',
  },
  {
    id: 'net-profit',
    value: '$92.5M',
    label: 'Net Profit',
    delta: '+51.9% YoY',
  },
  {
    id: 'roe',
    value: '40.6%',
    label: 'Return on Equity (ROE)',
    delta: '+18.8 pp',
  },
  {
    id: 'roa',
    value: '21.7%',
    label: 'Return on Assets (ROA)',
    delta: '+9.6 pp',
  },
  {
    id: 'cash-returned',
    value: '$143.8M',
    label: 'Cash Returned',
    delta: 'Dividends + buybacks',
  },
];

export const REVENUE_DOLLAR_BREAKDOWN: RevenueAllocationSlice[] = [
  {
    id: 'materials',
    label: 'Materials',
    sharePct: 36.0,
    amountM: 193.21,
    color: '#1755fb',
  },
  {
    id: 'labor-carry',
    label: 'Labor & Carry',
    sharePct: 18.6,
    amountM: 99.9,
    color: '#3b64c9',
  },
  {
    id: 'net-profit',
    label: 'Net profit',
    sharePct: 17.2,
    amountM: 92.49,
    color: '#0f3bb5',
  },
  {
    id: 'interest-tax-ps',
    label: 'Interest, tax, profit share',
    sharePct: 14.1,
    amountM: 75.77,
    color: '#60a5fa',
  },
  {
    id: 'depr-sga',
    label: 'Depreciation & SG&A',
    sharePct: 13.0,
    amountM: 69.98,
    color: '#93c5fd',
  },
  {
    id: 'other',
    label: 'Other',
    sharePct: 1.0,
    amountM: 5.45,
    color: '#cbd5e1',
  },
];

export const RETURN_RATIOS_COMPARISON: ComparativeBarMetric[] = [
  { id: 'roa', label: 'ROA', y2033: 12.1, y2034: 21.7, deltaLabel: '+9.6 pp' },
  { id: 'roe', label: 'ROE', y2033: 21.8, y2034: 40.6, deltaLabel: '+18.8 pp' },
];

export const STOCK_PRICE_COMPARISON = {
  y2033: 137,
  y2034: 184,
  exactClosing2034: '$184.41',
  changeLabel: '+$47.81',
  marketCap: '$713M',
  peRatio: '7.7×',
  bookValuePerShare: '$58.84',
  eps2033: 14.9,
  eps2034: 23.9,
  epsGrowthLabel: '+60% YoY',
} as const;

export const INCOME_DOLLARS_COMPARISON: ComparativeBarMetric[] = [
  { id: 'sales', label: 'Sales', y2033: 452.7, y2034: 536.8 },
  { id: 'variable-costs', label: 'Variable costs', y2033: 244.7, y2034: 293.1 },
  { id: 'contribution-margin', label: 'Contribution margin', y2033: 208.0, y2034: 243.7 },
  { id: 'ebit', label: 'EBIT', y2033: 122.4, y2034: 168.3 },
  { id: 'net-profit', label: 'Net profit', y2033: 60.9, y2034: 92.5 },
];

export const INCOME_MARGINS_COMPARISON: ComparativeBarMetric[] = [
  { id: 'cm-pct', label: 'Contribution margin', y2033: 45.9, y2034: 45.4 },
  { id: 'ebit-pct', label: 'EBIT margin', y2033: 27.0, y2034: 31.3 },
  { id: 'net-pct', label: 'Net margin', y2033: 13.4, y2034: 17.2 },
  { id: 'sga-pct', label: 'SG&A / sales', y2033: 8.8, y2034: 7.6 },
];

export const COST_STRUCTURE_PCT_SALES: ComparativeBarMetric[] = [
  { id: 'direct-material', label: 'Direct material', y2033: 36.3, y2034: 36.0 },
  { id: 'direct-labor', label: 'Direct labor', y2033: 17.1, y2034: 18.0 },
  { id: 'depreciation', label: 'Depreciation', y2033: 8.6, y2034: 5.5 },
  { id: 'sga', label: 'SG&A', y2033: 8.8, y2034: 7.6 },
  { id: 'other', label: 'Other', y2033: 1.5, y2034: 1.0 },
  { id: 'interest', label: 'Interest', y2033: 5.9, y2034: 4.3 },
  { id: 'taxes', label: 'Taxes', y2033: 7.4, y2034: 9.5 },
];

export const INCOME_HIGHLIGHTS: string[] = [
  'Sales rose to $536.8M and net profit to $92.5M; net margin improved from 13.4% to 17.2%.',
  'Depreciation fell from 8.6% to 5.5% of sales after plant and equipment was reduced from $581.6M to $439.8M.',
  'Long-term interest fell to $23.1M as $29.0M of long-term debt was retired early.',
  'Promotions were raised to $23.2M (4.3% of sales); the sales-force budget was cut to $11.3M.',
];

export const BALANCE_SHEET_ASSETS_STACK: BalanceSheetStackItem[] = [
  { label: 'Net fixed assets', y2033M: 417.3, y2034M: 288.8, color: '#1755fb' },
  { label: 'Inventory', y2033M: 25.6, y2034M: 26.7, color: '#0f3bb5' },
  { label: 'Receivables', y2033M: 42.2, y2034M: 66.2, color: '#60a5fa' },
  { label: 'Cash', y2033M: 18.9, y2034M: 44.8, color: '#0d9488' },
];

export const BALANCE_SHEET_FUNDING_STACK: BalanceSheetStackItem[] = [
  { label: 'Accounts payable', y2033M: 18.6, y2034M: 23.9, color: '#93c5fd' },
  { label: 'Long-term debt', y2033M: 206.5, y2034M: 175.1, color: '#3b64c9' },
  { label: 'Common stock', y2033M: 84.7, y2034M: 76.3, color: '#1755fb' },
  { label: 'Retained earnings', y2033M: 194.2, y2034M: 151.3, color: '#0f3bb5' },
];

export const CAPITAL_STRUCTURE_PCT_ASSETS: ComparativeBarMetric[] = [
  { id: 'current-assets', label: 'Current assets', y2033: 17.2, y2034: 32.3 },
  { id: 'fixed-assets', label: 'Fixed assets', y2033: 82.8, y2034: 67.7 },
  { id: 'total-liabilities', label: 'Total liabilities', y2033: 44.7, y2034: 46.7 },
  { id: 'equity', label: 'Equity', y2033: 55.3, y2034: 53.3 },
];

export const EQUITY_VS_DEBT_M: ComparativeBarMetric[] = [
  { id: 'equity-m', label: 'Total Equity ($M)', y2033: 278.9, y2034: 227.5 },
  { id: 'ltd-m', label: 'Long-Term Debt ($M)', y2033: 206.5, y2034: 175.1 },
];

export const CASH_FLOW_BRIDGE_M: ComparativeBarMetric[] = [
  { id: 'operations', label: 'Operations', y2033: 111.0, y2034: 106.6 },
  { id: 'investing', label: 'Investing', y2033: -132.8, y2034: 92.2 },
  { id: 'financing', label: 'Financing', y2033: 35.0, y2034: -172.8 },
  { id: 'net-change', label: 'Net change', y2033: 13.2, y2034: 25.9 },
];

export const CLOSING_CASH_COMPARISON = {
  y2033M: 18.9,
  y2034M: 44.8,
  exact2034K: 44_849,
} as const;

export const CAPITAL_RETURNED_2034: CapitalReturnItem[] = [
  {
    id: 'dividends',
    label: 'Dividends paid',
    amountM: 116.0,
    color: '#1755fb',
    note: '$30.00 dividend per share (16.3% yield)',
  },
  {
    id: 'debt-retired',
    label: 'Long-term debt retired',
    amountM: 29.0,
    color: '#60a5fa',
    note: 'Early retirement reducing interest burden to $23.1M',
  },
  {
    id: 'repurchases',
    label: 'Share repurchases',
    amountM: 27.8,
    color: '#0f3bb5',
    note: 'Accretive common stock buybacks ($27,804K)',
  },
];

export const SHAREHOLDER_RETURN_SUMMARY = {
  totalReturnedM: '$143.8M',
  subtitle: 'Total returned (dividends + buybacks)',
  dividendNote: '$30.00 dividend per share · 16.3% yield',
} as const;

export const MARKET_SNAPSHOT_BULLETS: string[] = [
  'Share price closed at $184.41 (+$47.81) with a market cap of $713M and a P/E of 7.7.',
  'Dollar market share rose from 32.84% to 34.71%; book value per share is $58.84.',
  'Cash from operations was $106.6M; selling $92.2M of plant (net) funded the dividend, buybacks, and debt retirement.',
  'Cash ended the year at $44.8M with no emergency loan and no current debt.',
];

export const SEGMENT_DEMAND_OUTLOOK_2035: SegmentDemandOutlook[] = [
  { segment: 'Traditional', actual2034K: 14_942, projected2035K: 16_317, growthPct: 9.2 },
  { segment: 'Low End', actual2034K: 21_707, projected2035K: 24_247, growthPct: 11.7 },
  { segment: 'High End', actual2034K: 8_490, projected2035K: 9_865, growthPct: 16.2 },
  { segment: 'Performance', actual2034K: 8_126, projected2035K: 9_735, growthPct: 19.8 },
  { segment: 'Size', actual2034K: 7_608, projected2035K: 9_000, growthPct: 18.3 },
];

export const PLANT_UTILIZATION_2034: PlantUtilizationRow[] = [
  { product: 'Dune', utilizationPct: 198, stockedOut: true, nextRoundCapacity: 1_500 },
  { product: 'Daze', utilizationPct: 180 },
  { product: 'Duck', utilizationPct: 180 },
  { product: 'Dell', utilizationPct: 179, stockedOut: true, nextRoundCapacity: 3_450 },
  { product: 'Dodo', utilizationPct: 171 },
  { product: 'Dumbo', utilizationPct: 158 },
  { product: 'Dream', utilizationPct: 149 },
  { product: 'Dot', utilizationPct: 131 },
];

export const DEBT_PROFILE_2034 = {
  totalBondsM: '$175.1M',
  creditRating: 'S&P B',
  leverageActual: 1.87,
  leverageTargetMin: 1.8,
  leverageTargetMax: 2.8,
  leverageScaleMin: 1.0,
  leverageScaleMax: 4.0,
  tranches: [
    { series: '12.6S2040', amountM: 30.6, yieldPct: 13.8, color: '#60a5fa' },
    { series: '12.8S2041', amountM: 32.5, yieldPct: 14.0, color: '#3b82f6' },
    { series: '13.2S2042', amountM: 46.5, yieldPct: 14.3, color: '#1755fb' },
    { series: '13.6S2043', amountM: 65.5, yieldPct: 14.5, color: '#0f3bb5' },
  ] satisfies BondTranche[],
} as const;

export const STRATEGIC_ROADMAP_2035: StrategicRoadmapStep[] = [
  {
    step: 1,
    title: 'Prioritize high-growth segments',
    detail:
      'Direct R&D and capacity toward Performance, Size, and High End (+16% to +20% projected demand growth).',
  },
  {
    step: 2,
    title: 'Reduce internal cannibalization',
    detail: 'Separate specifications, revisions, and pricing of Daze/Duck and Dream/Dumbo.',
  },
  {
    step: 3,
    title: 'Add first-shift capacity for stocked-out leaders',
    detail:
      'Expand capacity for Dell (179% utilization; 3,450 next-round capacity) and Dune (198% utilization; 1,500 next-round capacity), while tightening Dune R&D toward best fit.',
  },
  {
    step: 4,
    title: 'Strengthen credit profile',
    detail:
      'Continue retiring higher-coupon bonds ($175.1M outstanding) to move S&P rating upward from B while keeping leverage inside the 1.80–2.80 target range (actual 1.87).',
  },
];

export const CONSOLIDATED_BALANCE_SHEET: FinancialStatementRow[] = [
  { id: 'bs-assets-hdr', label: 'Assets', rowType: 'section', fy2034K: null, fy2033K: null },
  { id: 'bs-cash', label: 'Cash', rowType: 'item', fy2034K: 44_849, fy2033K: 18_908, indent: true },
  {
    id: 'bs-ar',
    label: 'Accounts receivable',
    rowType: 'item',
    fy2034K: 66_180,
    fy2033K: 42_173,
    indent: true,
  },
  {
    id: 'bs-inv',
    label: 'Inventory',
    rowType: 'item',
    fy2034K: 26_730,
    fy2033K: 25_601,
    indent: true,
  },
  {
    id: 'bs-curr-assets',
    label: 'Total current assets',
    rowType: 'subtotal',
    fy2034K: 137_759,
    fy2034Pct: '32.3%',
    fy2033K: 86_682,
    fy2033Pct: '17.2%',
  },
  {
    id: 'bs-ppe',
    label: 'Plant and equipment',
    rowType: 'item',
    fy2034K: 439_800,
    fy2033K: 581_600,
    indent: true,
  },
  {
    id: 'bs-acc-depr',
    label: 'Accumulated depreciation',
    rowType: 'item',
    fy2034K: -150_970,
    fy2033K: -164_296,
    indent: true,
  },
  {
    id: 'bs-fixed-assets',
    label: 'Total fixed assets',
    rowType: 'subtotal',
    fy2034K: 288_830,
    fy2034Pct: '67.7%',
    fy2033K: 417_304,
    fy2033Pct: '82.8%',
  },
  {
    id: 'bs-total-assets',
    label: 'Total assets',
    rowType: 'total',
    fy2034K: 426_588,
    fy2034Pct: '100.0%',
    fy2033K: 503_985,
    fy2033Pct: '100.0%',
  },
  { id: 'bs-liab-hdr', label: 'Liabilities', rowType: 'section', fy2034K: null, fy2033K: null },
  {
    id: 'bs-ap',
    label: 'Accounts payable',
    rowType: 'item',
    fy2034K: 23_920,
    fy2033K: 18_603,
    indent: true,
  },
  {
    id: 'bs-curr-debt',
    label: 'Current debt',
    rowType: 'item',
    fy2034K: 0,
    fy2033K: 0,
    indent: true,
  },
  {
    id: 'bs-curr-liab',
    label: 'Total current liabilities',
    rowType: 'subtotal',
    fy2034K: 23_920,
    fy2034Pct: '5.6%',
    fy2033K: 18_603,
    fy2033Pct: '3.7%',
  },
  {
    id: 'bs-ltd',
    label: 'Long term debt',
    rowType: 'item',
    fy2034K: 175_129,
    fy2033K: 206_514,
    indent: true,
  },
  {
    id: 'bs-noncurr-liab',
    label: 'Total non-current liabilities',
    rowType: 'subtotal',
    fy2034K: 175_129,
    fy2034Pct: '41.1%',
    fy2033K: 206_514,
    fy2033Pct: '41.0%',
  },
  {
    id: 'bs-total-liab',
    label: 'Total liabilities',
    rowType: 'subtotal',
    fy2034K: 199_049,
    fy2034Pct: '46.7%',
    fy2033K: 225_117,
    fy2033Pct: '44.7%',
  },
  { id: 'bs-eq-hdr', label: 'Equity', rowType: 'section', fy2034K: null, fy2033K: null },
  {
    id: 'bs-common-stock',
    label: 'Common stock',
    rowType: 'item',
    fy2034K: 76_253,
    fy2034Pct: '17.9%',
    fy2033K: 84_698,
    fy2033Pct: '16.8%',
    indent: true,
  },
  {
    id: 'bs-retained-earnings',
    label: 'Retained earnings',
    rowType: 'item',
    fy2034K: 151_287,
    fy2034Pct: '35.5%',
    fy2033K: 194_171,
    fy2033Pct: '38.5%',
    indent: true,
  },
  {
    id: 'bs-total-equity',
    label: 'Total equity',
    rowType: 'subtotal',
    fy2034K: 227_540,
    fy2034Pct: '53.3%',
    fy2033K: 278_869,
    fy2033Pct: '55.3%',
  },
  {
    id: 'bs-total-liab-eq',
    label: 'Total liabilities and equity',
    rowType: 'total',
    fy2034K: 426_588,
    fy2034Pct: '100.0%',
    fy2033K: 503_985,
    fy2033Pct: '100.0%',
  },
];

export const CONSOLIDATED_INCOME_STATEMENT: FinancialStatementRow[] = [
  {
    id: 'is-sales',
    label: 'Sales',
    rowType: 'subtotal',
    fy2034K: 536_794,
    fy2034Pct: '100.0%',
    fy2033K: 452_738,
    fy2033Pct: '100.0%',
  },
  { id: 'is-vc-hdr', label: 'Variable costs', rowType: 'section', fy2034K: null, fy2033K: null },
  {
    id: 'is-dl',
    label: 'Direct labor',
    rowType: 'item',
    fy2034K: 96_687,
    fy2034Pct: '18.0%',
    fy2033K: 77_418,
    fy2033Pct: '17.1%',
    indent: true,
  },
  {
    id: 'is-dm',
    label: 'Direct material',
    rowType: 'item',
    fy2034K: 193_206,
    fy2034Pct: '36.0%',
    fy2033K: 164_255,
    fy2033Pct: '36.3%',
    indent: true,
  },
  {
    id: 'is-inv-carry',
    label: 'Inventory carry',
    rowType: 'item',
    fy2034K: 3_208,
    fy2034Pct: '0.6%',
    fy2033K: 3_072,
    fy2033Pct: '0.7%',
    indent: true,
  },
  {
    id: 'is-total-vc',
    label: 'Total variable costs',
    rowType: 'subtotal',
    fy2034K: 293_101,
    fy2034Pct: '54.6%',
    fy2033K: 244_745,
    fy2033Pct: '54.1%',
  },
  {
    id: 'is-cm',
    label: 'Contribution margin',
    rowType: 'subtotal',
    fy2034K: 243_693,
    fy2034Pct: '45.4%',
    fy2033K: 207_993,
    fy2033Pct: '45.9%',
  },
  { id: 'is-pc-hdr', label: 'Period costs', rowType: 'section', fy2034K: null, fy2033K: null },
  {
    id: 'is-depr',
    label: 'Depreciation',
    rowType: 'item',
    fy2034K: 29_320,
    fy2034Pct: '5.5%',
    fy2033K: 38_773,
    fy2033Pct: '8.6%',
    indent: true,
  },
  {
    id: 'is-rd',
    label: 'R&D',
    rowType: 'item',
    fy2034K: 4_318,
    fy2034Pct: '0.8%',
    fy2033K: 3_952,
    fy2033Pct: '0.9%',
    indent: true,
  },
  {
    id: 'is-promo',
    label: 'Promotions',
    rowType: 'item',
    fy2034K: 23_200,
    fy2034Pct: '4.3%',
    fy2033K: 17_800,
    fy2033Pct: '3.9%',
    indent: true,
  },
  {
    id: 'is-salesforce',
    label: 'Salesforce',
    rowType: 'item',
    fy2034K: 11_250,
    fy2034Pct: '2.1%',
    fy2033K: 15_000,
    fy2033Pct: '3.3%',
    indent: true,
  },
  {
    id: 'is-admin',
    label: 'Administration',
    rowType: 'item',
    fy2034K: 1_889,
    fy2034Pct: '0.4%',
    fy2033K: 3_238,
    fy2033Pct: '0.7%',
    indent: true,
  },
  {
    id: 'is-sga',
    label: 'Total SG&A',
    rowType: 'subtotal',
    fy2034K: 40_657,
    fy2034Pct: '7.6%',
    fy2033K: 39_990,
    fy2033Pct: '8.8%',
  },
  {
    id: 'is-other',
    label: 'Other (fees, write-offs, TQM)',
    rowType: 'item',
    fy2034K: 5_451,
    fy2034Pct: '1.0%',
    fy2033K: 6_862,
    fy2033Pct: '1.5%',
    indent: true,
  },
  {
    id: 'is-ebit',
    label: 'EBIT',
    rowType: 'subtotal',
    fy2034K: 168_264,
    fy2034Pct: '31.3%',
    fy2033K: 122_368,
    fy2033Pct: '27.0%',
  },
  {
    id: 'is-st-int',
    label: 'Short term interest',
    rowType: 'item',
    fy2034K: 0,
    fy2034Pct: '0.0%',
    fy2033K: 0,
    fy2033Pct: '0.0%',
    indent: true,
  },
  {
    id: 'is-lt-int',
    label: 'Long term interest',
    rowType: 'item',
    fy2034K: 23_066,
    fy2034Pct: '4.3%',
    fy2033K: 26_808,
    fy2033Pct: '5.9%',
    indent: true,
  },
  {
    id: 'is-taxes',
    label: 'Taxes',
    rowType: 'item',
    fy2034K: 50_820,
    fy2034Pct: '9.5%',
    fy2033K: 33_446,
    fy2033Pct: '7.4%',
    indent: true,
  },
  {
    id: 'is-ps',
    label: 'Profit sharing',
    rowType: 'item',
    fy2034K: 1_888,
    fy2034Pct: '0.4%',
    fy2033K: 1_242,
    fy2033Pct: '0.3%',
    indent: true,
  },
  {
    id: 'is-net-profit',
    label: 'Net profit',
    rowType: 'total',
    fy2034K: 92_492,
    fy2034Pct: '17.2%',
    fy2033K: 60_872,
    fy2033Pct: '13.4%',
  },
];

export const CONSOLIDATED_CASH_FLOW_STATEMENT: FinancialStatementRow[] = [
  {
    id: 'cf-ops-hdr',
    label: 'Cash flows from operating activities',
    rowType: 'section',
    fy2034K: null,
    fy2033K: null,
  },
  { id: 'cf-ni', label: 'Net income', rowType: 'item', fy2034K: 92_492, fy2033K: 60_872, indent: true },
  { id: 'cf-depr', label: 'Depreciation', rowType: 'item', fy2034K: 29_320, fy2033K: 38_773, indent: true },
  {
    id: 'cf-extra',
    label: 'Extraordinary gains/losses/write-offs',
    rowType: 'item',
    fy2034K: 4_599,
    fy2033K: 3_440,
    indent: true,
  },
  { id: 'cf-ap', label: 'Accounts payable', rowType: 'item', fy2034K: 5_316, fy2033K: -1_977, indent: true },
  { id: 'cf-inv', label: 'Inventory', rowType: 'item', fy2034K: -1_129, fy2033K: 15_333, indent: true },
  {
    id: 'cf-ar',
    label: 'Accounts receivable',
    rowType: 'item',
    fy2034K: -24_007,
    fy2033K: -5_441,
    indent: true,
  },
  {
    id: 'cf-net-ops',
    label: 'Net cash from operations',
    rowType: 'subtotal',
    fy2034K: 106_590,
    fy2033K: 111_000,
  },
  {
    id: 'cf-inv-hdr',
    label: 'Cash flows from investing activities',
    rowType: 'section',
    fy2034K: null,
    fy2033K: null,
  },
  {
    id: 'cf-plant',
    label: 'Plant improvements',
    rowType: 'item',
    fy2034K: 92_170,
    fy2033K: -132_800,
    indent: true,
  },
  {
    id: 'cf-net-inv',
    label: 'Net cash from investing activities',
    rowType: 'subtotal',
    fy2034K: 92_170,
    fy2033K: -132_800,
  },
  {
    id: 'cf-fin-hdr',
    label: 'Cash flows from financing activities',
    rowType: 'section',
    fy2034K: null,
    fy2033K: null,
  },
  {
    id: 'cf-div',
    label: 'Dividends paid',
    rowType: 'item',
    fy2034K: -116_016,
    fy2033K: 0,
    indent: true,
  },
  {
    id: 'cf-sale-stock',
    label: 'Sales of common stock',
    rowType: 'item',
    fy2034K: 0,
    fy2033K: 0,
    indent: true,
  },
  {
    id: 'cf-buyback',
    label: 'Purchase of common stock',
    rowType: 'item',
    fy2034K: -27_804,
    fy2033K: -9_673,
    indent: true,
  },
  {
    id: 'cf-ltd-in',
    label: 'Cash from long term debt',
    rowType: 'item',
    fy2034K: 0,
    fy2033K: 65_536,
    indent: true,
  },
  {
    id: 'cf-ltd-retire',
    label: 'Retirement of long term debt',
    rowType: 'item',
    fy2034K: -29_000,
    fy2033K: 0,
    indent: true,
  },
  {
    id: 'cf-curr-debt',
    label: 'Change in current debt (net)',
    rowType: 'item',
    fy2034K: 0,
    fy2033K: -20_850,
    indent: true,
  },
  {
    id: 'cf-net-fin',
    label: 'Net cash from financing activities',
    rowType: 'subtotal',
    fy2034K: -172_820,
    fy2033K: 35_013,
  },
  {
    id: 'cf-net-change',
    label: 'Net change in cash position',
    rowType: 'subtotal',
    fy2034K: 25_940,
    fy2033K: 13_213,
  },
  {
    id: 'cf-open-cash',
    label: 'Opening cash position',
    rowType: 'item',
    fy2034K: 18_908,
    fy2033K: 5_696,
    indent: true,
  },
  {
    id: 'cf-close-cash',
    label: 'Closing cash position',
    rowType: 'total',
    fy2034K: 44_849,
    fy2033K: 18_908,
  },
];
