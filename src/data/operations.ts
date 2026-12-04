import type { SdgInitiative } from './types';

export const MARKETING_EXECUTION = {
  headline: 'Marketing & Commercial Execution',
  intro:
    'Digby strengthened its competitive position in FY2034 through a customer-centric marketing approach aligned with the company’s Broad Differentiation strategy. By maintaining a diversified portfolio of eight sensor products across five market segments, Digby achieved an overall unit market share of 33.6%, exceeding its strategic objective of 32.0% and representing an increase of 2.5 percentage points from 31.1% in FY2033.',
  unitMarketShare: {
    value: '33.6%',
    yoyChange: '+2.5 pp YoY',
    priorYear: '31.1% (FY2033)',
    objective: '32.0% target',
  },
  keyHighlights: [
    'Dell and Dune: Primary revenue drivers, contributing 37.9% of total revenue ($108.35M on 6.191M units at $17.50/unit for Dell; $95.06M and 44.1% Size share for Dune).',
    'Dodo: Fastest-growing product, with 201.4% revenue growth (+206% unit growth to 1,548k units) and segment market share increasing from 7.7% to 19.1%.',
    'Seven out of eight products recorded positive year-over-year revenue growth.',
  ],
  budget: {
    totalM: 34.45,
    pctOfRevenue: '6.42%',
    promotionM: 23.2,
    promotionSharePct: 67.34,
    promotionPctRevenue: '4.32%',
    salesM: 11.25,
    salesSharePct: 32.66,
    salesPctRevenue: '2.10%',
    revenuePerSpend: '15.58×',
    shareOfVoice: '33.38%',
    marketShareToSovRatio: '1.01',
  },
  channelStats: {
    averageAwareness: '89.75%',
    awarenessYoy: '+4.38 pp YoY',
    awarenessPriorYear: '85.38% in 2033',
    averageAccessibility: '99.50%',
    accessibilityTargetStatus: '8/8 products exceeded 90% target',
  },
  executionPillars: [
    {
      title: 'Near-Universal Channel Accessibility',
      body: '8 of 8 products exceeded the 90% corporate target, averaging 99.50% (100% on Daze, Duck, Dell, Dot, and Dodo; 99% on Dumbo, Dream, and Dune), eliminating distribution friction across OEM buyers.',
    },
    {
      title: 'Broad-Based Brand Awareness Gains',
      body: 'Portfolio awareness climbed +4.38 pp from 85.38% in 2033 to 89.75% in 2034, led by Daze (94%), Dot (91%), and Duck (90%), with every single sensor gaining at least +4 percentage points year-over-year.',
    },
    {
      title: 'Flagship Launch Momentum (Dodo) & Cash-Cow Leverage (Dell & Dune)',
      body: 'Supported by integrated B2B omnichannel campaigns (Trade Shows, Print Catalogs, Direct Mail, Web, Email, and Social Media), Dodo surged +201.4% in revenue (+206% unit growth to 1,548k units), while Dell (25.49× ROI) and Dune (22.11× ROI) delivered exceptional commercial leverage.',
    },
  ],
  visualFrames: [
    {
      id: 'ces-2034',
      title: 'CES 2034 — Las Vegas, USA',
      caption: 'Trade show showcase at CES 2034 in Las Vegas, USA.',
      tagline: 'Next-Gen Sensing Intelligence for a Safer, Smarter World',
      domains: ['Mobility', 'Smart Industry', 'Smart Environment', 'Smart Living'],
    },
    {
      id: 'b2b-portal',
      title: 'Digital B2B Product Portal',
      caption: 'Digital B2B product portal supporting DODO’s +201.4% revenue expansion.',
      tagline: 'DODO Performance Sensor — Integrated OEM Specification & Ordering Hub',
      domains: ['Sensor Portfolio', 'Research & Development', 'Production'],
    },
  ],
} as const;

export const PRODUCTION_OPERATIONS = {
  kpis: [
    { value: '20.13 M', label: 'Units Produced & Sold (+22.0% YoY)' },
    { value: '45.4%', label: 'Contribution Margin ($243.69M, #2 of 6)' },
    { value: '7.27%', label: 'Forecast Error (MAPE across 8 lines)' },
    { value: '0.60%', label: 'Inventory Carry Cost (% of sales)' },
  ],
  throughputHeadline: 'High-Throughput Scaling with Disciplined Margins',
  throughputCopy:
    'In FY 2034, Digby scaled manufacturing output by 22.0% to deliver 20,126,000 sensors while protecting an industry-leading $243.69 million in gross contribution (45.4% contribution margin, #2 of 6). Rather than sacrificing profitability for volume, every assembly line operated in a healthy 36%–58% contribution margin band, led by flagship cash generator Dell at 58% and Traditional staples Daze (47%) and Duck (46%). Across the plant, utilization averaged 168.3%, reflecting deliberate second-shift deployment on high-demand lines to maximize fixed-asset throughput without overbuilding idle capacity.',
  portfolioTotal: {
    forecastK: 20419,
    actualSoldK: 20126,
    mapePct: 7.27,
    contributionMarginPct: 45.4,
    plantUtilizationPct: 168.3,
    endingInvK: 1553,
    endingInvYoy: '-4.0%',
  },
  forecastingTakeaways:
    'Portfolio Mean Absolute Percentage Error (MAPE) tightened to 7.27% in FY 2034 (improving from 8.16% in 2030), with 20.42 million units forecasted against 20.13 million units sold. Near-exact demand alignment on Dune (0.88% APE), Dream (2.57% APE), and Daze (3.63% APE) cut total ending inventory by 4.0% year-over-year to 1,553k units, representing just 4.98% of sales (#2 leanest in the industry) and compressing inventory carrying costs to 0.60% of sales ($3.21 million, down from 0.68% in FY 2033). Modest safety buffers on Performance lines Dot (279k) and Dodo (267k) reflected Dodo’s rapid +206% unit ramp, while zero-inventory finishes on Dell and Dune confirmed full sell-through against peak segment demand.',
  costLeadership: {
    headline: 'Permanent Cost Advantages Outpacing Wage Inflation',
    summary:
      'Over eight years, Digby expanded its contribution margin by 17.1 percentage points, from 28.3% in FY 2026 to 45.4% ($243.69 million) in FY 2034. Even as industry hourly wages climbed 5.0% ($28.15 to $29.56/hr) and second-shift production increased in FY 2034, two structural levers protected unit profitability:',
    levers: [
      {
        title: 'Front-Loaded TQM Returns',
        detail:
          'Investing $40.0 million in Total Quality Management across 2029–2031 permanently locked in a 14.00% labor cost reduction, 11.80% material cost reduction, and 60.02% administrative cost reduction, requiring $0 in additional spend from 2032 through 2034.',
      },
      {
        title: 'Targeted Automation',
        detail:
          'Portfolio automation averaged 7.38, anchored by a maximum of 10.0 automation on flagship volume leader Dell (compressing direct labor to $1.62/unit for a 57.9% contribution margin) and 8.0 automation on Traditional staples Daze and Duck.',
      },
    ],
  },
  assetOptimization: {
    metrics: [
      { value: '+$92.17M', label: 'Net Cash from Capacity Right-Sizing' },
      { value: '1.26×', label: 'Asset Turnover (Up from 0.90×)' },
      { value: '2 Lines', label: 'Stockouts to Resolve in FY 2035 (Dell & Dune)' },
    ],
    capacityRightSizing:
      'Rather than carrying idle fixed assets in mature segments, management divested surplus first-shift capacity in FY 2034 (including 850k units on Daze), generating +$92.17 million in net investing cash inflow. This disciplined asset management lifted company-wide Asset Turnover from 0.90× in FY 2033 to 1.26× in FY 2034, freeing capital to fund shareholder returns while maintaining $44.85 million in closing cash reserves.',
    stockoutPostMortem:
      'While lean scheduling kept carrying costs at 0.60% of sales, recurring stockouts on Dell (179% utilization; beat forecast by 564k units) and Dune (maxed at its 198% factory ceiling while absorbing 513k units of rival spillover) capped high-margin upside. Capturing this unmet demand without second-shift margin drag makes targeted first-shift capacity expansion on Dune and Dell, paired with tighter production scheduling on Dot and Dodo, our #1 operational priority for FY 2035.',
  },
} as const;

export const SUSTAINABILITY_ESG = {
  headline: 'Sustainability at Digby',
  introParagraphs: [
    'At Digby, sustainability is the operational architecture driving our business, our manufacturing processes, and our long-term vision. We integrate environmental stewardship, human capital investment, and disciplined governance into every tier of our operations.',
    'Our sensor solutions play an essential role in enhancing system efficiency, safety, and operational precision across industrial, commercial, and high-technology applications. Internally, our multi-year commitment to Total Quality Management (TQM), UNEP Green Programs, and GEMI Total Quality Environmental Management (TQEM) Sustainability Initiatives has transformed our manufacturing footprint—permanently stripping out raw material waste, reducing direct labor intensity, and shortening Research & Development (R&D) cycle times.',
  ],
  workforceHero: {
    newHires: '+387',
    asOfDate: 'as of 31 December 2034',
    summary:
      'Expanded total complement +25.7% from 1,010 to 1,270 employees (751 first-shift; 519 second-shift) via 387 new hires, 127 turnover replacements (10.0% turnover rate), and 0 layoffs, slashing HR admin costs -80.4% from $1,971K in 2033 to $387K in 2034 while sustaining 100.0% productivity.',
    metrics: [
      { label: 'Total Workforce', value: '1,270', detail: '+25.7% vs. 1,010 in 2033 (751 1st-shift; 519 2nd-shift)' },
      { label: 'Layoffs & Separation Pay', value: '0 / $0', detail: 'Down from 374 layoffs & $1,870K in 2033' },
      { label: 'HR Admin Expenses', value: '$387K', detail: '-80.4% YoY (down from $1,971K in 2033)' },
      { label: 'Compensation & Profit Sharing', value: '$29.56/hr', detail: 'Up from $28.15/hr + $1,888K profit sharing' },
    ],
  },
  sdgs: [
    {
      number: 8,
      title: 'Decent Work and Economic Growth',
      color: '#a21942',
      headlineMetric: '14.00% unit labor cost reduction • 0 layoffs',
      description:
        'Through GEMI TQEM Sustainability Initiatives, Digby redesigned production methods to protect employee health, minimize environmental hazards, and eliminate toxic by-products. Combining TQEM Sustainability Initiatives, Quality Initiative Training, and 6 Sigma permanently reduced unit labor costs by 14.00%, while expanding high-productivity employment (387 hires, zero layoffs) and sharing economic value ($1,888K profit sharing; $536.79M economic output).',
      secondaryDetail:
        'By eliminating workforce downsizing, separation pay dropped from $1,870K (on 374 layoffs in 2033) to $0 in 2034, cutting total HR administrative expenses by -80.4% (from $1,971K to $387K) while raising competitive hourly compensation to $29.56/hr (up from $28.15/hr) alongside $1,888K in employee profit sharing.',
    },
    {
      number: 9,
      title: 'Industry, Innovation and Infrastructure',
      color: '#fd6925',
      headlineMetric: '40.01% R&D cycle time reduction • CPOS 55–60',
      description:
        'Leveraged Concurrent Engineering and Quality Function Deployment to accelerate clean, high-precision sensor innovation through a 40.01% reduction in R&D cycle time and full-spectrum CPOS leadership (55–60 across all 8 lines).',
    },
    {
      number: 12,
      title: 'Responsible Consumption and Production',
      color: '#bf8b2e',
      headlineMetric: '11.80% material reduction • 0.60% carry cost',
      description:
        'Cutting direct material consumption by 11.80% across 20.13 million units sold via UNEP Green Programs, GEMI TQEM, Continuous Process Improvement, and 6 Sigma, while integrating Vendor/JIT with precision forecasting (7.27% MAPE) minimized warehouse waste, holding ending inventory carrying costs to 0.60% of sales ($3,208K).',
    },
    {
      number: 13,
      title: 'Climate Action',
      color: '#3f7e44',
      headlineMetric: 'Miniaturized OEM energy efficiency',
      description:
        'Delivering miniaturized, high-reliability sensors (such as Dune in Size and Dream/Dumbo in High End) that enable downstream OEMs to optimize energy efficiency and reduce system footprints.',
    },
  ] satisfies SdgInitiative[],
} as const;
