import { withBase } from './assets';
import type { NavChapter, StrategicPillar, StakeholderValue } from './types';

export const REPORT_META = {
  company: 'Digby',
  legalName: 'Digby Sensor Technologies',
  industryId: 'Digby Sensor Technologies',
  title: 'Annual Report 2034',
  fiscalYear: 'FY 2034',
  periodCovered: '2026–2034 Eight-Year Horizon | Fiscal Year Ended December 31, 2034',
  coverTagline: 'DREAM BIG',
  brandHeadline: 'ENGINEERED FOR PERFORMANCE',
  brandSubheadline: 'BUILT FOR THE FUTURE.',
  missionStatement:
    'Digby exists to lead the sensor industry across every market by uniting cutting-edge innovation, design excellence, and uncompromising product reliability with operational agility and sustainability to create enduring value for our customers, workforce, and shareholders.',
  pdfDownloadPath: withBase('/digby-annual-report-2034.pdf'),
  pdfFileName: 'Digby-Annual-Report-2034.pdf',
  reportEditionNote:
    'Compiled directly from the Digby — Annual Report 2034 (Fiscal Year Ended December 31, 2034). Every figure, narrative, table, and chart matches the source publication with zero extrapolated estimates.',
  publishingDetails: {
    publisher: 'Digby Sensor Technologies',
    address: '999 Phutthamonthon 4 Rd., Salaya, Phutthamonthon, Nakhon Pathom 73170, Thailand',
    phone: '+66 2 000 1659',
    email: 'info@digbysensors.com',
    editing: 'Digby Sensor Technologies – Corporate Communications & Investor Relations',
    analytics: 'Digby Strategic Planning & R&D Analytics Team',
    design: 'Digby Sensor Technologies',
    publicationDetails: '2034 Annual Report (Fiscal Year Ended December 31, 2034)',
  },
} as const;

export const NAV_CHAPTERS: NavChapter[] = [
  { id: 'overview', label: 'Overview', shortLabel: 'Overview', pageRef: 'pp. 1–3' },
  { id: 'highlights', label: 'Key Figures', shortLabel: 'Key Figures', pageRef: 'p. 4' },
  { id: 'leadership-letter', label: 'CEO Letter', shortLabel: 'CEO Letter', pageRef: 'p. 5' },
  { id: 'strategy-markets', label: 'Strategy & Markets', shortLabel: 'Markets', pageRef: 'pp. 6–7' },
  { id: 'product-rd', label: 'Product Portfolio & R&D', shortLabel: 'R&D', pageRef: 'pp. 8–12' },
  { id: 'marketing-operations', label: 'Commercial & Operations', shortLabel: 'Operations', pageRef: 'pp. 13–18' },
  { id: 'financial-data', label: 'Financial Data', shortLabel: 'Financials', pageRef: 'pp. 4, 7, 16–18' },
  { id: 'sustainability', label: 'Sustainability & ESG', shortLabel: 'ESG', pageRef: 'pp. 19–20' },
  { id: 'finance-report', label: 'Finance & Statements', shortLabel: 'Finance', pageRef: '' },
];

export const CEO_LETTER = {
  salutation: 'Dear Stakeholders,',
  pullQuote:
    'Sustainable market leadership belongs to companies that treat precision engineering, operational discipline, and capital allocation as a single integrated system.',
  paragraphs: [
    'Eight years ago, we set out with a clear conviction: in an era defined by rapid industrial transformation, sustainable market leadership belongs to companies that treat precision engineering, operational discipline, and capital allocation as a single integrated system.',
    'We committed to maintaining a premier, technologically superior presence across every single market segment—from high-volume industrial staples to ultra-compact, high-reliability precision instruments—ensuring our brands withstand the test of time.',
    'Today, as we close fiscal year 2034, that commitment has delivered historic results.',
    'Digby achieved $536.8 million in net revenue and $92.5 million in net profit. The company recorded a 45.4% contribution margin ($243.69 million in gross contribution), ranking second in the industry while selling 20,126,000 total units (+22.0% year-over-year). We captured a commanding 34.71 percent share of total industry revenue, standing more than 11 percentage points ahead of our nearest competitor. Our stock price rose $47.81 in a single year to close at $184.41—more than five times our $34.25 baseline—while earning an 89 out of 100 on the industry Balanced Scorecard and outperforming the 95th percentile across global industry benchmarks.',
    'Digby is the result of a long term vision and the work of our people. It is built to compound innovation, efficiency, and trust year after year. Moving forward, Digby will continue extending its Broad Differentiation advantage by accelerating R&D updates in high-growth segments (Performance, Size, and High End), preserving optimal brand accessibility, and maintaining strict capital discipline to sustain superior shareholder returns.',
    'We carry this opportunity forward with responsibility, determination, and optimism for what comes next.',
    'To our employees, partners, customers, and shareholders around the world—thank you.',
  ],
  executiveCallouts: [
    {
      label: 'Closing Stock Price',
      value: '$184.41',
      detail: '+$47.81 in FY 2034 (>5× $34.25 baseline)',
    },
    {
      label: 'Balanced Scorecard',
      value: '89 / 100',
      detail: 'Outperforming 95th percentile globally',
    },
    {
      label: 'Total Units Sold',
      value: '20.13M',
      detail: '20,126,000 units (+22.0% YoY)',
    },
    {
      label: 'Revenue Leadership',
      value: '+11.85 pp',
      detail: '34.71% share vs. 22.86% nearest rival',
    },
  ],
  signatory: {
    name: 'Teerathad Udomjitwiwat',
    role: 'Founder and CEO, Digby',
    date: 'December 2034',
  },
} as const;

export const STRATEGIC_PILLARS: StrategicPillar[] = [
  {
    id: 'innovation',
    title: 'Innovation',
    description: 'Advance next-generation sensor technologies to address evolving market needs.',
    icon: 'innovation',
  },
  {
    id: 'design-excellence',
    title: 'Design Excellence',
    description: 'Deliver user-centric, high-performance solutions that set industry benchmarks.',
    icon: 'design',
  },
  {
    id: 'product-reliability',
    title: 'Product Reliability',
    description: 'Ensure consistent quality and trust across our product portfolio.',
    icon: 'reliability',
  },
  {
    id: 'operational-agility',
    title: 'Operational Agility',
    description: 'Respond quickly to market opportunities and customer needs.',
    icon: 'agility',
  },
  {
    id: 'sustainability',
    title: 'Sustainability',
    description: 'Integrate responsible practices to drive long-term, sustainable growth.',
    icon: 'sustainability',
  },
];

export const STAKEHOLDER_VALUES: StakeholderValue[] = [
  {
    group: 'Customers',
    promise: 'High-value, reliable sensor solutions.',
    icon: 'customers',
  },
  {
    group: 'Workforce',
    promise: 'A safe, inclusive, and growth-oriented workplace.',
    icon: 'workforce',
  },
  {
    group: 'Shareholders',
    promise: 'Sustainable growth and long-term value.',
    icon: 'shareholders',
  },
];

export const GOVERNANCE_LEADERSHIP = {
  namedExecutives: [
    {
      name: 'Teerathad Udomjitwiwat',
      title: 'Founder and Chief Executive Officer',
      entity: 'Digby Sensor Technologies',
      tenureNote: 'Eight-year leadership horizon (2026–2034)',
      focus:
        'Architect of Digby’s Broad Differentiation strategy uniting precision R&D engineering, operational discipline, and capital allocation across all five sensor market segments.',
      sourcePage: 'Page 5',
    },
  ],
  executiveTeamVisualCaption:
    'Digby Executive Leadership Team (five senior leaders photographed at corporate headquarters, Annual Report p. 6).',
  boardAndRosterDisclosure:
    'In the finalized FY 2034 Annual Report, Founder and CEO Teerathad Udomjitwiwat is the individually named officer, while four additional executive leadership team members appear in the corporate leadership portrait.',
  governancePrinciples: [
    {
      title: 'Broad Differentiation Oversight',
      detail:
        'Disciplined governance across all five sensor segments (Traditional, Low End, High End, Performance, Size), sustaining CPOS 55–60 leadership across all 8 product lines.',
    },
    {
      title: 'Capital Allocation Discipline',
      detail:
        'Generated +$92.17M net investing cash inflow through strategic capacity right-sizing, lifting Asset Turnover from 0.90× to 1.26× while holding $44.85M in closing cash reserves.',
    },
    {
      title: 'Integrated Sustainability Architecture',
      detail:
        'Embedded environmental stewardship (UNEP Green Programs, GEMI TQEM), human capital investment (zero layoffs, $1,888K profit sharing), and disciplined governance into every tier of operations.',
    },
    {
      title: 'Benchmark Accountability',
      detail:
        'Evaluated against global industry benchmarks via the Balanced Scorecard, achieving 89 out of 100 and outperforming the 95th percentile worldwide.',
    },
  ],
} as const;
