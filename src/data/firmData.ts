export interface FirmIdentity {
  brandName: string;
  navbarBrandLead: string;
  navbarBrandAccent: string;
  legalEntityName: string;
  sebiEntityName: string;
  proprietorAndAnalyst: string;
  analystCredentials: string;
  sebiRegNo: string;
  sebiCategory: string;
  bseEnlistmentNo: string;
  baslStatus: string;
  nismStatus: string;
  registeredAddress: string;
  shortAddress: string;
  phoneDisplay: string;
  phoneHref: string;
  supportEmail: string;
  complianceEmail: string;
  businessHours: string[];
  originalDomain: string;
  disclaimers: {
    topbar: string;
    standard: string;
    sidebar: string;
    illustration: string;
  };
}

export const FIRM_IDENTITY: FirmIdentity = {
  brandName: 'UncoverMarketEdge Research',
  navbarBrandLead: 'UncoverMarket',
  navbarBrandAccent: 'Edge',
  legalEntityName: 'UncoverMarketEdge Research Private Limited',
  sebiEntityName: 'Uncover Markets Capital Analytics',
  proprietorAndAnalyst: 'Darpan Aggarwal',
  analystCredentials: 'SEBI Registered Research Analyst · IIT Kanpur Alumnus',
  sebiRegNo: 'INH000026859',
  sebiCategory: 'Research Analyst (SEBI RA Regulations, 2014)',
  bseEnlistmentNo: '7134',
  baslStatus: 'BASL Member',
  nismStatus: 'NISM Certified',
  registeredAddress:
    'F-25/57, Greenview Apartments, Sector-3, Rohini, Delhi, National Capital Territory of Delhi — 110085',
  shortAddress: 'F-25/57, Greenview Apartments, Sector-3, Rohini, Delhi — 110085',
  phoneDisplay: '+91 7619625303',
  phoneHref: 'tel:+917619625303',
  supportEmail: 'support@uncovermarket.com',
  complianceEmail: 'compliance@uncovermarkets.org',
  businessHours: ['Mon – Fri: 9:00 AM – 6:00 PM IST', 'Sat: 10:00 AM – 2:00 PM IST'],
  originalDomain: 'https://www.uncovermarketedge.com/',
  disclaimers: {
    topbar:
      'Investments in securities market are subject to market risks. Read all related documents carefully before investing.',
    standard:
      'Registration granted by SEBI and certification from NISM in no way guarantee performance of the intermediary or provide any assurance of returns to investors.',
    sidebar:
      'Registration granted by SEBI, membership of BASL and certification from NISM in no way guarantee performance of the intermediary or provide any assurance of returns to investors.',
    illustration:
      'The securities quoted are for illustration only and are not recommendatory. Past performance is not indicative of future results.',
  },
};

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  category: 'equities' | 'commodities' | 'hni';
  categoryLabel: string;
  riskLevel: 'High' | 'Very High';
  horizon: string;
  cadence: string;
  startingPrice: string;
  summary: string;
  highlights: string[];
  iconName:
    | 'TrendingUp'
    | 'BarChart3'
    | 'SlidersHorizontal'
    | 'Wheat'
    | 'Coins'
    | 'Layers'
    | 'Flame'
    | 'Briefcase';
}

export const SERVICES: ServiceItem[] = [
  {
    slug: 'stock-cash',
    title: 'Stock Cash Subscription',
    shortTitle: 'Stock Cash',
    category: 'equities',
    categoryLabel: 'Equities & Delivery',
    riskLevel: 'High',
    horizon: 'Intraday / Positional',
    cadence: '1–2 Calls / Day',
    startingPrice: '₹29,000* +GST / mo',
    summary:
      'Fundamental and technical equity cash research covering stock selection, entry/exit levels, portfolio alignment, and structured risk management.',
    highlights: [
      'Stock Selection',
      'Investment Advice',
      'Risk Management',
      'Market Insights',
      'Portfolio Management',
      'Customised Strategies',
      'Regular Updates',
      'Educational Resources',
    ],
    iconName: 'TrendingUp',
  },
  {
    slug: 'futures',
    title: 'Stock / Index Futures',
    shortTitle: 'Index & Stock Futures',
    category: 'equities',
    categoryLabel: 'Derivatives',
    riskLevel: 'Very High',
    horizon: 'Intraday / Positional',
    cadence: '1–2 Calls / Day',
    startingPrice: '₹38,500* +GST / mo',
    summary:
      'Disciplined NSE stock and index futures setups engineered around defined entry-exit triggers, leverage discipline, rollover tracking, and hedging.',
    highlights: [
      'Futures Strategy',
      'Entry & Exit Levels',
      'Index Analysis',
      'Leverage Management',
      'Rollover Advisory',
      'Hedging Solutions',
      'Real-Time Alerts',
      'Performance Tracking',
    ],
    iconName: 'BarChart3',
  },
  {
    slug: 'options',
    title: 'Stock / Index Options',
    shortTitle: 'Index & Stock Options',
    category: 'equities',
    categoryLabel: 'Derivatives',
    riskLevel: 'Very High',
    horizon: 'Intraday',
    cadence: '1–2 Calls / Day',
    startingPrice: '₹35,555* +GST / mo',
    summary:
      'Defined-risk options research integrating Greeks analysis, implied volatility tracking, weekly/monthly expiry setups, and live adjustment guidance.',
    highlights: [
      'Options Strategy Design',
      'Greeks Analysis',
      'Weekly & Monthly Expiry',
      'Premium Collection',
      'Volatility Trading',
      'Defined Risk Trades',
      'Adjustment Guidance',
      'Educational Workshops',
    ],
    iconName: 'SlidersHorizontal',
  },
  {
    slug: 'commodity',
    title: 'Commodity (MCX / NCDEX)',
    shortTitle: 'Commodity MCX',
    category: 'commodities',
    categoryLabel: 'Commodities',
    riskLevel: 'Very High',
    horizon: 'Intraday / Positional',
    cadence: '1–2 Calls / Day',
    startingPrice: '₹39,999* +GST / mo',
    summary:
      'Multi-commodity research across MCX and NCDEX integrating global macro correlations, currency impact, seasonal cycles, and margin risk guidance.',
    highlights: [
      'MCX Trading Calls',
      'NCDEX Advisory',
      'Global Commodity Tracking',
      'Seasonal Analysis',
      'Currency Impact Analysis',
      'Supply & Demand Research',
      'Risk & Margin Guidance',
      'News & Event Alerts',
    ],
    iconName: 'Wheat',
  },
  {
    slug: 'bullions',
    title: 'Bullions Subscription',
    shortTitle: 'Bullions',
    category: 'commodities',
    categoryLabel: 'Precious Metals',
    riskLevel: 'Very High',
    horizon: 'Intraday / Positional',
    cadence: 'Research Desk Coverage',
    startingPrice: 'Custom / Segment Desk',
    summary:
      'Gold and silver market intelligence combining international COMEX price tracking, safe-haven flows, INR currency correlation, and portfolio hedging.',
    highlights: [
      'Gold & Silver Calls',
      'International Price Tracking',
      'Safe-Haven Analysis',
      'Physical vs Futures Guidance',
      'Festival & Seasonal Demand',
      'Currency Correlation',
      'Portfolio Hedging',
      'Long-Term Investment View',
    ],
    iconName: 'Coins',
  },
  {
    slug: 'base-metals',
    title: 'Base Metals Subscription',
    shortTitle: 'Base Metals',
    category: 'commodities',
    categoryLabel: 'Industrial Metals',
    riskLevel: 'Very High',
    horizon: 'Intraday / Positional',
    cadence: 'Research Desk Coverage',
    startingPrice: 'Custom / Segment Desk',
    summary:
      'Comprehensive industrial metal coverage across Copper, Aluminium, Zinc, Nickel, Lead, and Tin linking LME/MCX spreads with China demand indicators.',
    highlights: [
      'Multi-Metal Coverage (Copper, Aluminium, Zinc, Nickel, Lead, Tin)',
      'Industrial Demand Analysis',
      'China Market Intelligence',
      'LME & MCX Correlation',
      'Supply Chain Research',
      'Intraday & Positional Calls',
      'Macro Economic Indicators',
      'Risk-Adjusted Recommendations',
    ],
    iconName: 'Layers',
  },
  {
    slug: 'energy',
    title: 'Energy Subscription',
    shortTitle: 'Energy',
    category: 'commodities',
    categoryLabel: 'Energy Markets',
    riskLevel: 'Very High',
    horizon: 'Intraday / Positional',
    cadence: 'Event-Driven Alerts',
    startingPrice: 'Custom / Segment Desk',
    summary:
      'Crude Oil and Natural Gas advisory guided by OPEC+ policy tracking, US EIA inventory releases, refinery trends, and geopolitical risk modeling.',
    highlights: [
      'Crude Oil Advisory',
      'Natural Gas Research',
      'OPEC & Geopolitical Analysis',
      'US Inventory Data Tracking',
      'Refinery & Demand Trends',
      'Renewable Energy Transition',
      'Currency & Macro Correlation',
      'Timely Trade Alerts',
    ],
    iconName: 'Flame',
  },
  {
    slug: 'hni',
    title: 'HNI Subscription',
    shortTitle: 'HNI Advisory',
    category: 'hni',
    categoryLabel: 'Private Wealth & HNI',
    riskLevel: 'High',
    horizon: 'Multi-Asset Strategic',
    cadence: 'Priority Direct Desk',
    startingPrice: 'Bespoke Mandate',
    summary:
      'High-touch institutional advisory with a dedicated relationship manager, direct analyst access, multi-asset coordination, and quarterly reviews.',
    highlights: [
      'Dedicated Relationship Manager',
      'Personalised Portfolio Strategy',
      'Multi-Asset Advisory',
      'Priority Research Access',
      'Exclusive Market Calls',
      'Tax Efficiency Planning',
      'Direct Analyst Access',
      'Quarterly Portfolio Review',
    ],
    iconName: 'Briefcase',
  },
];

export interface PricingTierRow {
  service: string;
  subtitle: string;
  monthly: number | null;
  quarterly: number | null;
  halfYearly: number | null;
  risk: 'High' | 'Very High';
  duration: string;
  callsPerDay: string;
  delivery: string;
  slug?: string;
}

export const REGULAR_PLANS: PricingTierRow[] = [
  {
    service: 'Stock Cash Subscription',
    subtitle: 'Equity / Delivery',
    monthly: 29000,
    quarterly: 63000,
    halfYearly: 94000,
    risk: 'High',
    duration: 'Intraday / Positional',
    callsPerDay: '1–2 Calls',
    delivery: 'SMS',
    slug: 'stock-cash',
  },
  {
    service: 'Stock / Index Futures',
    subtitle: 'Equity & Index Derivatives',
    monthly: 38500,
    quarterly: 68500,
    halfYearly: 98500,
    risk: 'Very High',
    duration: 'Intraday / Positional',
    callsPerDay: '1–2 Calls',
    delivery: 'SMS',
    slug: 'futures',
  },
  {
    service: 'Stock / Index Options',
    subtitle: 'Greeks & Expiry Strategies',
    monthly: 35555,
    quarterly: 65555,
    halfYearly: 95555,
    risk: 'Very High',
    duration: 'Intraday',
    callsPerDay: '1–2 Calls',
    delivery: 'SMS',
    slug: 'options',
  },
  {
    service: 'Commodity (MCX / NCDEX)',
    subtitle: 'Bullions, Metals & Energy',
    monthly: 39999,
    quarterly: 69999,
    halfYearly: 99000,
    risk: 'Very High',
    duration: 'Intraday / Positional',
    callsPerDay: '1–2 Calls',
    delivery: 'SMS',
    slug: 'commodity',
  },
];

export const PREMIUM_PLANS: PricingTierRow[] = [
  {
    service: 'Stock Cash Subscription',
    subtitle: 'Equity / Delivery',
    monthly: 69000,
    quarterly: 148000,
    halfYearly: null,
    risk: 'Very High',
    duration: 'Intraday',
    callsPerDay: '1–2 Calls',
    delivery: 'Chat / Voice with Executive',
    slug: 'stock-cash',
  },
  {
    service: 'Stock / Index Futures',
    subtitle: 'Equity & Index Derivatives',
    monthly: 79900,
    quarterly: 149500,
    halfYearly: null,
    risk: 'Very High',
    duration: 'Intraday',
    callsPerDay: '1–2 Calls',
    delivery: 'Chat / Voice with Executive',
    slug: 'futures',
  },
  {
    service: 'Stock / Index Options',
    subtitle: 'Greeks & Expiry Strategies',
    monthly: 75555,
    quarterly: 149999,
    halfYearly: null,
    risk: 'Very High',
    duration: 'Intraday',
    callsPerDay: '1–2 Calls',
    delivery: 'Chat / Voice with Executive',
    slug: 'options',
  },
  {
    service: 'Dynamic Service',
    subtitle: 'BTST / STBT / Swing',
    monthly: 75555,
    quarterly: null,
    halfYearly: null,
    risk: 'Very High',
    duration: 'Intraday / Positional',
    callsPerDay: '1–2 Calls',
    delivery: 'Chat / Voice with Executive',
    slug: 'stock-cash',
  },
  {
    service: 'Commodity (MCX / NCDEX)',
    subtitle: 'Bullions, Metals & Energy',
    monthly: 78000,
    quarterly: 149999,
    halfYearly: null,
    risk: 'Very High',
    duration: 'Intraday',
    callsPerDay: '1–2 Calls',
    delivery: 'Chat / Voice with Executive',
    slug: 'commodity',
  },
];

export const CORE_STRENGTHS = [
  'Expertise & Decade-Long Experience',
  'Comprehensive, Multi-Asset Services',
  'Customisation & Flexibility',
  'Technology-Driven Innovation',
  'Documented Client Success Stories',
  'Clear Value Proposition',
];

export const WHY_CHOOSE_US = [
  {
    num: '01',
    title: 'Expertise & Experience',
    description:
      'Years of experience across equity, commodity, and derivatives markets with a seasoned research team.',
  },
  {
    num: '02',
    title: 'Comprehensive Coverage',
    description:
      'From cash equities to commodities, options to HNI portfolios — we cover all major investment avenues.',
  },
  {
    num: '03',
    title: 'Technology & Innovation',
    description:
      'Data-driven research backed by proprietary analytical tools and real-time market intelligence systems.',
  },
  {
    num: '04',
    title: 'Transparency & Trust',
    description:
      'SEBI-registered with full regulatory compliance, grievance mechanisms, and clear disclosure standards.',
  },
];

export const ABOUT_PILLARS = [
  {
    title: 'Research Excellence',
    description:
      'Comprehensive market analysis backed by years of expertise and a disciplined methodology.',
  },
  {
    title: 'Tailored Solutions',
    description:
      'Customised research and advisory services designed to align with your specific investment horizon and risk profile.',
  },
  {
    title: 'Innovation First',
    description:
      'Technology-driven approach combining quantitative screening and structured analytical frameworks with analyst oversight.',
  },
  {
    title: 'Transparency',
    description:
      'Clear communication, documented research levels, and open disclosure of methodologies and conflicts of interest.',
  },
  {
    title: 'Client Success',
    description:
      'Dedicated support team assisting clients across onboarding, KYC compliance, and research delivery.',
  },
  {
    title: 'Regulatory Compliance',
    description:
      'SEBI-registered Research Analyst operating strictly under SEBI (Research Analysts) Regulations, 2014.',
  },
];

export const MENTORSHIP_HIGHLIGHTS = [
  {
    title: '1-on-1 Guidance',
    description:
      'Personalised mentorship sessions structured around your experience level, capital size, and trading discipline.',
  },
  {
    title: 'Live Market Trading',
    description:
      'Real-time observation of order structure, trend invalidation, and institutional risk pacing during market hours.',
  },
  {
    title: 'Advanced Strategies',
    description:
      'Multi-timeframe price action, derivatives structuring, volatility skews, and positional setup execution.',
  },
  {
    title: 'Risk Management',
    description:
      'Position sizing, drawdown ceilings, stop-loss discipline, and capital preservation rules before every entry.',
  },
];

export const MENTORSHIP_MODULES = [
  {
    code: '01',
    title: 'Foundation & Market Mechanics',
    description:
      'Market structure, liquidity cycles, cash vs derivatives architecture, order flow fundamentals, and institutional catalysts.',
  },
  {
    code: '02',
    title: 'Advanced Technicals & Price Action',
    description:
      'Multi-timeframe trend analysis, supply-demand zones, breakout validation, volume profile, and relative strength screening.',
  },
  {
    code: '03',
    title: 'Derivatives & Options Trading',
    description:
      'Options Greeks in practice, implied volatility regimes, defined-risk spread design, and weekly/monthly expiry adjustments.',
  },
  {
    code: '04',
    title: 'Trading Psychology & Execution',
    description:
      'Rule-based execution checklists, trade journaling, handling drawdowns, and building repeatable behavioral discipline.',
  },
];

export const BANK_DETAILS = {
  bankName: 'IndusInd Bank',
  accountType: 'Current Account',
  accountHolder: 'Uncover Markets Capital Analytics',
  accountNumber: '259650174842',
  ifscCode: 'INDB0000145',
  homeBranch: 'Rohini',
  upiId: '9650174842-4@ybl',
  notice:
    'Kindly do not make any payment to a savings account or personal UPI. If you are making any payment, please pay only to our official Company Current Account or Company UPI ID listed below. We are not responsible for any transactions made to unauthorised personal accounts.',
  transferTimingNote:
    'RTGS is available on all working days from 7:00 AM to 6:00 PM IST. NEFT and IMPS are available 24×7. Please email your payment confirmation to support@uncovermarket.com or call +91 7619625303 for verification and activation.',
};

export const FAQS = [
  {
    q: 'How quickly will I receive a response after submitting this form?',
    a: 'Our team typically responds within one business day (Mon – Fri: 9:00 AM – 6:00 PM IST, Sat: 10:00 AM – 2:00 PM IST). For urgent queries, please call us directly at +91 7619625303.',
  },
  {
    q: 'Is UncoverMarketEdge Research registered with SEBI?',
    a: 'Yes. UncoverMarketEdge Research operates as a SEBI-registered Research Analyst (Reg. No. INH000026859, registered as Uncover Markets Capital Analytics / Prop. Darpan Aggarwal, BSE Enlistment No. 7134) and is a member of BASL with NISM-certified research standards.',
  },
  {
    q: 'Can I switch between subscription plans after joining?',
    a: 'Yes, you can upgrade or transition between subscription plans by contacting our support team at support@uncovermarket.com, and they will guide you through the applicable terms and onboarding adjustments.',
  },
  {
    q: 'Are the tips and recommendations guaranteed to be profitable?',
    a: 'No. All investments in securities markets are subject to market risk. Our recommendations are research-based and never carry assured or guaranteed returns. Past performance is not indicative of future results. Please read all related disclosures carefully before investing.',
  },
  {
    q: 'What markets and segments do you cover?',
    a: 'We cover equities (Stock Cash, Index/Stock Futures, Index/Stock Options), commodities (MCX/NCDEX), bullions (Gold & Silver), base metals (Copper, Aluminium, Zinc, Nickel, Lead, Tin), energy (Crude Oil & Natural Gas), plus dedicated HNI research and 1-on-1 Mentorship.',
  },
];

export const ESCALATION_MATRIX = [
  {
    step: 'Level 01',
    role: 'Customer Support Desk',
    contact: 'support@uncovermarket.com · +91 7619625303',
    sla: 'Initial acknowledgement & resolution within 24–48 business hours',
    detail:
      'Email your Client ID, subscription reference, and full details of your query or issue so a tracking ticket can be issued.',
  },
  {
    step: 'Level 02',
    role: 'Compliance & Grievance Officer',
    contact: 'compliance@uncovermarkets.org · F-25/57, Greenview Apartments, Sector-3, Rohini, Delhi 110085',
    sla: 'Formal escalation review within 48–72 working hours (statutory cap: 30 days)',
    detail:
      'If a complaint remains unresolved at Level 1, escalate directly to the Compliance Officer overseeing SEBI RA Reg. INH000026859.',
  },
  {
    step: 'Level 03',
    role: 'SEBI SCORES 2.0 Portal',
    contact: 'https://scores.gov.in/',
    sla: 'Statutory regulatory redressal portal',
    detail:
      'If you remain dissatisfied with the resolution provided, lodge your grievance directly on SEBI SCORES citing Registration No. INH000026859.',
    externalUrl: 'https://scores.gov.in/',
  },
  {
    step: 'Level 04',
    role: 'SMART ODR (Online Dispute Resolution)',
    contact: 'https://smartodr.in/',
    sla: 'Conciliation & online arbitration mechanism',
    detail:
      'After exhausting the SCORES channel, investors may initiate formal online conciliation/arbitration via the SEBI-mandated SMART ODR portal.',
    externalUrl: 'https://smartodr.in/',
  },
];

export const COMPLAINT_BOARD_TEMPLATE = [
  { source: 'Directly from Investors', pendingPrev: 0, received: 0, resolved: 0, totalPending: 0, pendingOver3M: 0, avgDays: 0 },
  { source: 'SEBI (SCORES)', pendingPrev: 0, received: 0, resolved: 0, totalPending: 0, pendingOver3M: 0, avgDays: 0 },
  { source: 'Other Sources (if any)', pendingPrev: 0, received: 0, resolved: 0, totalPending: 0, pendingOver3M: 0, avgDays: 0 },
];

export const SERVICE_PHOTOS: Record<string, { src: string; srcSet: string; alt: string }> = {
  'stock-cash': {
    src: './assets/images/svc-stock-cash.webp',
    srcSet: './assets/images/svc-stock-cash-800.webp 800w, ./assets/images/svc-stock-cash.webp 1280w',
    alt: 'National Stock Exchange building exterior in Bandra-Kurla Complex Mumbai',
  },
  futures: {
    src: './assets/images/svc-futures.webp',
    srcSet: './assets/images/svc-futures-800.webp 800w, ./assets/images/svc-futures.webp 1280w',
    alt: 'Multi-screen institutional trading desk analyzing live market quotes and futures order books',
  },
  options: {
    src: './assets/images/svc-options.webp',
    srcSet: './assets/images/svc-options-800.webp 800w, ./assets/images/svc-options.webp 1280w',
    alt: 'Analyst notebook and structured setup journal for defined-risk options trading',
  },
  commodity: {
    src: './assets/images/svc-commodity.webp',
    srcSet: './assets/images/svc-commodity-800.webp 800w, ./assets/images/svc-commodity.webp 1280w',
    alt: 'Golden wheat grain harvest representing MCX and NCDEX commodity markets',
  },
  bullions: {
    src: './assets/images/svc-bullions.webp',
    srcSet: './assets/images/svc-bullions-800.webp 800w, ./assets/images/svc-bullions.webp 1280w',
    alt: 'Stacked investment-grade gold bullion bars for precious metals research',
  },
  'base-metals': {
    src: './assets/images/svc-base-metals.webp',
    srcSet: './assets/images/svc-base-metals-800.webp 800w, ./assets/images/svc-base-metals.webp 1280w',
    alt: 'Industrial metal electrolysis smelting facility for copper and aluminium supply research',
  },
  energy: {
    src: './assets/images/svc-energy.webp',
    srcSet: './assets/images/svc-energy-800.webp 800w, ./assets/images/svc-energy.webp 1280w',
    alt: 'Refinery towers and energy infrastructure along coastal port facility',
  },
  hni: {
    src: './assets/images/svc-hni.webp',
    srcSet: './assets/images/svc-hni-800.webp 800w, ./assets/images/svc-hni.webp 1280w',
    alt: 'Bright modern conference room for private High-Net-Worth portfolio reviews',
  },
};
