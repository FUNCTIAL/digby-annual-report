export interface NavChapter {
  id: string;
  label: string;
  shortLabel: string;
  pageRef: string;
}

export interface KpiHighlight {
  id: string;
  label: string;
  value: string;
  exactDetail: string;
  yoyBadge: string;
  yoyDirection: 'up' | 'neutral' | 'leader';
  subtext: string;
}

export interface StrategicPillar {
  id: string;
  title: string;
  description: string;
  icon: 'innovation' | 'design' | 'reliability' | 'agility' | 'sustainability';
}

export interface StakeholderValue {
  group: string;
  promise: string;
  icon: 'customers' | 'workforce' | 'shareholders';
}

export interface IndustryDemandPoint {
  year: number;
  demandUnits: number;
}

export interface CompetitorRow {
  company: string;
  isDigby: boolean;
  dollarMarketShare: number;
  revenueM: number;
  closingStockPrice: number;
  dilutedEps: number;
}

export interface SegmentRevenue {
  id: string;
  name: string;
  shareOfRevenue: number;
  revenue2033: number;
  revenue2034: number;
  products: { name: string; revenueM: number }[];
  description: string;
  highlight?: string;
}

export interface EightYearMetric {
  year: number;
  totalSalesM: number;
  contributionMarginM: number;
  variableCostsM: number;
  contributionMarginPct: number;
  milestone?: string;
}

export interface FinancialDisclosureItem {
  category: 'Profitability' | 'Capital & Cash' | 'Commercial & R&D' | 'Workforce & Efficiency';
  metric: string;
  fy2034: string;
  fy2033OrBaseline: string;
  changeOrRank: string;
  sourcePage: string;
}

export type SegmentName = 'Traditional' | 'Low End' | 'High End' | 'Performance' | 'Size';

export interface SensorProduct {
  name: string;
  primarySegment: SegmentName;
  pfmn: number;
  size: number;
  mtbfHrs: number;
  ageDec31: number;
  listPrice: number;
  satt: number;
  cpos: number;
  survey: number;
  segmentSizeUnits: number;
  segSharePct: number;
  revenueM: number;
  revenueMixPct: number;
  awarenessPct: number;
  accessibilityPct: number;
  contributionMarginPct: number;
  plantUtilizationPct: number;
  forecastK: number;
  actualSoldK: number;
  apePct: number;
  endingInvK: number;
  stockout: boolean;
  geBubbleSize: number;
  geDisplayCpos: number;
  geDisplaySatt: number;
  highlightNote?: string;
}

export interface GeNineBoxCell {
  attractiveness: 'High' | 'Medium' | 'Low';
  strength: 'High' | 'Medium' | 'Low';
  label: string;
  priorityTag?: string;
  products: string[];
  summary: string;
}

export interface MdsPoint {
  name: string;
  x: number;
  y: number;
  isDigby: boolean;
}

export interface MdsVector {
  label: string;
  x: number;
  y: number;
}

export interface MdsSegmentMap {
  id: string;
  segment: SegmentName;
  title: string;
  digbyProducts: string[];
  pc1Variance: number;
  pc2Variance: number;
  totalVariance: number;
  xDomain: [number, number];
  yDomain: [number, number];
  points: MdsPoint[];
  vectors: MdsVector[];
  analysis: string;
  keyTakeaway: string;
}

export interface SdgInitiative {
  number: 8 | 9 | 12 | 13;
  title: string;
  color: string;
  headlineMetric: string;
  description: string;
  secondaryDetail?: string;
}

export interface FinanceKpiCard {
  id: string;
  value: string;
  label: string;
  delta: string;
}

export interface RevenueAllocationSlice {
  id: string;
  label: string;
  sharePct: number;
  amountM: number;
  color: string;
}

export interface ComparativeBarMetric {
  id: string;
  label: string;
  y2033: number;
  y2034: number;
  deltaLabel?: string;
}

export interface BalanceSheetStackItem {
  label: string;
  y2033M: number;
  y2034M: number;
  color: string;
}

export interface CapitalReturnItem {
  id: string;
  label: string;
  amountM: number;
  color: string;
  note: string;
}

export interface SegmentDemandOutlook {
  segment: SegmentName;
  actual2034K: number;
  projected2035K: number;
  growthPct: number;
}

export interface PlantUtilizationRow {
  product: string;
  utilizationPct: number;
  stockedOut?: boolean;
  nextRoundCapacity?: number;
}

export interface BondTranche {
  series: string;
  amountM: number;
  yieldPct: number;
  color: string;
}

export interface StrategicRoadmapStep {
  step: number;
  title: string;
  detail: string;
}

export interface FinancialStatementRow {
  id: string;
  label: string;
  rowType: 'section' | 'item' | 'subtotal' | 'total';
  fy2034K: number | null;
  fy2034Pct?: string;
  fy2033K: number | null;
  fy2033Pct?: string;
  indent?: boolean;
}
