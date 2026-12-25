export const MEDIA_ASSETS = {
  directorPortrait: '/src/assets/images/director_portrait_hero_1798125434523.jpg',
  campusWide: '/src/assets/images/campus_architecture_wide_1798125436563.jpg',
  senateHall: '/src/assets/images/senate_lecture_hall_1798125432556.jpg',
} as const;

export const CREATOR_WEBSITES = [
  {
    id: 'personal-portfolio',
    title: 'My Portfolio Website',
    url: 'https://dimpalkhambayat.github.io/dimpal-portfolio-website/',
    category: 'Personal Showcase',
    description:
      'Explore projects, technical capabilities, design work, and contact details across software engineering and modern web development.',
  },
  {
    id: 'incubation-centre',
    title: 'College Incubation Centre Website',
    url: 'https://dypcoeiincubationcentre.com/',
    category: 'Official Institutional Platform',
    description:
      'Official website of the College Incubation Centre highlighting student startups, mentorship programs, innovation initiatives, and events.',
  },
] as const;

export interface MetricItem {
  value: string;
  label: string;
  detail: string;
}

export interface CredentialItem {
  label: string;
  value: string;
  subvalue?: string;
}

export interface VisionPillar {
  number: string;
  title: string;
  summary: string;
  focus: string;
}

export type JourneyCategory = 'all' | 'executive' | 'advisory';

export interface JourneyEntry {
  id: string;
  period: string;
  duration: string;
  role: string;
  institution: string;
  location: string;
  category: Exclude<JourneyCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  outcomes: string[];
}

export interface MilestoneItem {
  id: string;
  year: string;
  category: string;
  title: string;
  summary: string;
  detail: string;
  attribution: string;
}

export interface PublicationItem {
  id: string;
  year: string;
  format: string;
  title: string;
  publisher: string;
  summary: string;
  citation: string;
}

export interface ExpertiseDomain {
  id: string;
  index: string;
  title: string;
  summary: string;
  frameworks: string[];
  keynotes: string[];
  impactNote: string;
}

/**
 * Consistent illustrative profile baseline (2004–2026 = 22 years total):
 * - 2021–Present (5 yrs): Director, Nalanda Institute (Bengaluru)
 * - 2015–2021 (6 yrs): Dean of Faculty, Deccan School of Public Policy (Hyderabad)
 * - 2009–2015 (6 yrs): Professor & Chair, Indraprastha Institute (New Delhi)
 * - 2004–2009 (5 yrs): Assistant Professor & JRF, Clare Hall, Cambridge (UK)
 * Concurrent advisory roles (do not add extra years to total):
 * - 2018–2023: Visiting Distinguished Fellow, University of Oxford (UK)
 * - 2013–2017: Senior Policy Advisor, Asia-Pacific Education Governance Council
 */
export const HERO_METRICS: MetricItem[] = [
  {
    value: '22 Years',
    label: 'Academic Experience',
    detail: '2004–2026 illustrative career timeline',
  },
  {
    value: '₹120 Cr',
    label: 'Research Funding',
    detail: 'Illustrative cumulative grants & endowments',
  },
  {
    value: '48',
    label: 'Published Works',
    detail: 'Illustrative books, volumes & articles',
  },
  {
    value: '18',
    label: 'Partner Institutions',
    detail: 'Illustrative academic exchange agreements',
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    label: 'Current Appointment (2021–Present)',
    value: 'Director & Chair Professor of Institutional Governance',
    subvalue: 'Nalanda Institute of Governance & Applied Research, Bengaluru (Illustrative)',
  },
  {
    label: 'Doctoral Degree (2004 · Illustrative)',
    value: 'PhD in Development Economics & Public Policy',
    subvalue: 'Modeled on Cambridge doctoral training (Clare Hall, United Kingdom)',
  },
  {
    label: 'Prior Degrees (1998–2000 · Illustrative)',
    value: 'M.Sc. Economics (2000) · London School of Economics',
    subvalue: 'B.A. (Hons) Economics (1998) · St. Stephen’s College, University of Delhi',
  },
  {
    label: 'Fellowships (Illustrative)',
    value: 'Fellow, South Asian Society for Public Governance',
    subvalue: 'Visiting Distinguished Fellow, Oxford Forum (2018–2023)',
  },
  {
    label: 'Advisory Service (Illustrative)',
    value: 'Advisory Panel on Higher Education Quality Standards',
    subvalue: 'Editorial Board Member, Journal of Applied Governance',
  },
];

export const VISION_PILLARS: VisionPillar[] = [
  {
    number: '01',
    title: 'Research Rigor & Public Relevance',
    summary:
      'Aligning foundational scholarship with pressing civic questions—from climate-resilient urban planning to equitable digital public infrastructure—without sacrificing methodological depth.',
    focus: 'Illustrative benchmark: 60% of faculty labs engaged in applied civic research.',
  },
  {
    number: '02',
    title: 'Interdisciplinary Curriculum Architecture',
    summary:
      'Bridging traditional faculty silos by pairing economics, data science, constitutional law, and ethics inside problem-centered graduate studios.',
    focus: 'Illustrative benchmark: 8 joint-degree pathways launched across four departments.',
  },
  {
    number: '03',
    title: 'Equitable Access & Merit Scholarships',
    summary:
      'Expanding endowment-backed doctoral and master’s fellowships so talented scholars from varied regional and economic backgrounds can pursue research.',
    focus: 'Illustrative benchmark: 35% of incoming doctoral cohorts funded by fellowships.',
  },
  {
    number: '04',
    title: 'Global Institutional Diplomacy',
    summary:
      'Building reciprocal North–South academic consortia rooted in co-authored research, faculty sabbaticals, and shared digital archival repositories.',
    focus: 'Illustrative benchmark: 18 active academic exchange partnerships across Asia & Europe.',
  },
];

export const JOURNEY_ENTRIES: JourneyEntry[] = [
  {
    id: 'nalanda-director',
    period: '2021–Present',
    duration: '5 years',
    role: 'Director & Professor of Institutional Governance',
    institution: 'Nalanda Institute of Governance & Applied Research (Illustrative)',
    location: 'Bengaluru, India',
    category: 'executive',
    categoryLabel: 'Executive Role',
    summary:
      'Leads an illustrative multidisciplinary graduate institute serving approximately 1,800 students and 115 faculty members, overseeing academic strategy, endowment stewardship, and campus renewal.',
    outcomes: [
      'Strengthened peer-reviewed faculty research output and interdisciplinary center collaboration.',
      'Established the Centre for Climate Finance and the Digital Commons Policy Lab.',
      'Stewarded a multi-year ₹120 Cr grant and endowment campaign alongside the Board.',
    ],
  },
  {
    id: 'oxford-fellow',
    period: '2018–2023',
    duration: 'Concurrent',
    role: 'Visiting Distinguished Fellow',
    institution: 'Oxford Forum for Public Governance (Illustrative)',
    location: 'Oxford, United Kingdom',
    category: 'advisory',
    categoryLabel: 'Advisory & Visiting',
    summary:
      'Held concurrently alongside executive roles in India; convened annual academic roundtables uniting South Asian and European scholars on university financing and governance.',
    outcomes: [
      'Co-authored a joint working paper on transparent university board charters.',
      'Co-supervised 6 doctoral colloquia on fiscal federalism and public service delivery.',
    ],
  },
  {
    id: 'deccan-dean',
    period: '2015–2021',
    duration: '6 years',
    role: 'Dean of Faculty & Academic Affairs',
    institution: 'Deccan School of Public Policy (Illustrative)',
    location: 'Hyderabad, India',
    category: 'executive',
    categoryLabel: 'Executive Role',
    summary:
      'Directed tenure architecture, curriculum modernization, and faculty recruitment during a six-year phase of structured institutional expansion.',
    outcomes: [
      'Recruited 24 scholars across economics, constitutional law, and quantitative policy.',
      'Coordinated institutional quality-assurance renewal with commendations in research ethics.',
      'Launched an Executive Leadership Seminar series for mid-career public administrators.',
    ],
  },
  {
    id: 'unesco-panel',
    period: '2013–2017',
    duration: 'Concurrent',
    role: 'Senior Policy Advisor, Higher Education Commission',
    institution: 'Asia-Pacific Education Governance Council (Illustrative)',
    location: 'Geneva & New Delhi',
    category: 'advisory',
    categoryLabel: 'Advisory & Visiting',
    summary:
      'Served concurrently as an external advisor to regional task forces on quality assurance, open-access scholarly publishing, and credit recognition.',
    outcomes: [
      'Contributed comparative guidelines on cross-border credit transfer for 8 partner systems.',
      'Presented policy briefings at annual governance forums across South and East Asia.',
    ],
  },
  {
    id: 'indraprastha-chair',
    period: '2009–2015',
    duration: '6 years',
    role: 'Professor & Chair, Department of Political Economy',
    institution: 'Indraprastha Institute of Advanced Studies (Illustrative)',
    location: 'New Delhi, India',
    category: 'executive',
    categoryLabel: 'Executive Role',
    summary:
      'Built the department’s quantitative methods curriculum and mentored doctoral candidates entering academia, policy research institutes, and public service.',
    outcomes: [
      'Improved doctoral completion timeliness while maintaining thesis peer-review standards.',
      'Secured multi-year consortium funding for longitudinal household economics research.',
    ],
  },
  {
    id: 'cambridge-fellow',
    period: '2004–2009',
    duration: '5 years',
    role: 'Assistant Professor & Junior Research Fellow',
    institution: 'Clare Hall, University of Cambridge (Illustrative)',
    location: 'Cambridge, United Kingdom',
    category: 'executive',
    categoryLabel: 'Executive Role',
    summary:
      'Following illustrative doctoral studies completed in 2004, conducted empirical fieldwork on municipal fiscal accountability and rural institutional resilience.',
    outcomes: [
      'Published first scholarly monograph examining local public finance reform (2008).',
      'Taught graduate seminars in development economics and applied econometrics.',
    ],
  },
];

export const ACHIEVEMENT_MILESTONES: MilestoneItem[] = [
  {
    id: 'governance-citation',
    year: '2025',
    category: 'Illustrative Honor',
    title: 'Citation for Academic Governance & Mentorship',
    summary:
      'Recognized in this illustrative profile for advancing interdisciplinary senate governance, faculty meritocracy, and open-access policy research.',
    detail:
      'Following an internal five-year peer review of the Nalanda Institute (2021–2025), documented highlights included expanding merit fellowships to 35% of incoming doctoral cohorts, balanced departmental representation on the Academic Senate, and two open public policy data archives.',
    attribution: 'Higher Education Leadership Forum (Illustrative)',
  },
  {
    id: 'endowment-milestone',
    year: '2024',
    category: 'Grants & Endowments',
    title: '₹120 Cr Cumulative Research & Fellowship Funding',
    summary:
      'Reached a long-term cumulative funding milestone supporting endowed faculty chairs, graduate stipends, and interdisciplinary research labs.',
    detail:
      'Coordinated philanthropic foundations, alumni patrons, and competitive research trusts to sustain 6 permanent faculty chairs, laboratory infrastructure, and tuition-plus-stipend fellowships for scholars from underrepresented districts.',
    attribution: 'Nalanda Institute Board of Governors (Illustrative)',
  },
  {
    id: 'global-consortium',
    year: '2023',
    category: 'Global Collaboration',
    title: 'Coordinator, 18-Institution Academic Exchange Network',
    summary:
      'Consolidated bilateral and multilateral university partnerships enabling reciprocal faculty sabbaticals, joint doctoral committees, and shared archives.',
    detail:
      'Working with academic leaders across South Asia and Europe, established structured exchange pathways linking 18 partner institutions—supporting co-authored policy briefs and visiting research terms for emerging scholars.',
    attribution: 'International Partnerships Office · Bengaluru (Illustrative)',
  },
  {
    id: 'digital-commons',
    year: '2021',
    category: 'Public Scholarship',
    title: 'Open Policy Archive & Digital Pedagogy Initiative',
    summary:
      'Curated institutional lecture notes and working papers into a freely accessible archive serving over 12,000 readers and educators annually.',
    detail:
      'Launched an open-courseware effort translating foundational seminars in economics, constitutional governance, and data ethics into four regional languages to widen equitable access beyond campus walls.',
    attribution: 'Digital Commons Committee (Illustrative)',
  },
];

export const SELECTED_PUBLICATIONS: PublicationItem[] = [
  {
    id: 'pub-2025',
    year: '2025',
    format: 'Book Monograph',
    title: 'The Civic University: Governing Research Institutions in an Age of Complexity',
    publisher: 'Illustrative Academic Press',
    summary:
      'An executive treatise examining how university boards safeguard scholarly independence while fulfilling clear civic accountability expectations.',
    citation: 'Malhotra, A. (2025). The Civic University: Governing Research Institutions in an Age of Complexity. Illustrative Academic Press, 340 pp.',
  },
  {
    id: 'pub-2023',
    year: '2023',
    format: 'Journal Article',
    title: 'Fiscal Federalism and Adaptive Higher Education Financing in Emerging Economies',
    publisher: 'Journal of Applied Governance (Illustrative)',
    summary:
      'Empirical comparison of multi-tier public funding formulas across 12 Asian and Latin American university systems from 2004 to 2022.',
    citation: 'Malhotra, A., & Rao, S. (2023). Journal of Applied Governance, Vol. 19, No. 2, pp. 44–72.',
  },
  {
    id: 'pub-2021',
    year: '2021',
    format: 'Policy Report',
    title: 'Architectures of Trust: Ethics Frameworks for AI in Public Administration',
    publisher: 'Nalanda–Oxford Policy Series (Illustrative)',
    summary:
      'Practical procurement, auditing, and algorithmic transparency guidance piloted by four municipal governance departments.',
    citation: 'Malhotra, A., Krishnan, V., & Lindholm, E. (2021). Joint Policy Working Paper No. 18, 68 pp.',
  },
  {
    id: 'pub-2019',
    year: '2019',
    format: 'Edited Volume',
    title: 'Institutional Resilience: Essays in South Asian Governance Reform',
    publisher: 'Illustrative University Monograph Series',
    summary:
      'Curated collection of 12 scholarly essays evaluating civil service modernization, municipal finance, and university autonomy.',
    citation: 'Malhotra, A. (Ed.). (2019). Institutional Resilience: Essays in South Asian Governance Reform. Illustrative University Monograph Series, 296 pp.',
  },
];

export const EXPERTISE_DOMAINS: ExpertiseDomain[] = [
  {
    id: 'governance',
    index: '01',
    title: 'Academic Governance & Accreditation',
    summary:
      'Designing transparent senate statutes, tenure frameworks, board oversight protocols, and quality-assurance roadmaps.',
    frameworks: [
      'Balanced faculty-administration co-governance charters',
      'Outcome-based program review & accreditation readiness',
      'Research integrity, ethics board, and conflict-of-interest policy',
    ],
    keynotes: [
      'Autonomy with Accountability: Modernizing University Boards',
      'Faculty Meritocracy Without Metric Fatigue',
    ],
    impactNote: 'Illustrative scope: Advised 6 university boards across India and Europe on charter reform.',
  },
  {
    id: 'policy',
    index: '02',
    title: 'Public Policy & Economic Strategy',
    summary:
      'Translating empirical development economics into durable frameworks for fiscal federalism, social protection, and urban resilience.',
    frameworks: [
      'Sub-national fiscal transfer modeling & municipal budgeting',
      'Evidence-based evaluation for higher education missions',
      'Public-private infrastructure governance in emerging markets',
    ],
    keynotes: [
      'Building State Capacity for the Next Quarter Century',
      'Financing Knowledge Economies Beyond Traditional Grants',
    ],
    impactNote: 'Illustrative scope: Contributed briefs to 4 state and regional policy commissions.',
  },
  {
    id: 'research',
    index: '03',
    title: 'Research Ecosystem & Grant Strategy',
    summary:
      'Architecting multi-year grant pipelines, seed funding, and interdisciplinary centers that sustain long-horizon scholarship.',
    frameworks: [
      'Philanthropic endowment structuring & named chair governance',
      'Competitive consortium bidding across research funding agencies',
      'Open-access repositories & reproducible research incentives',
    ],
    keynotes: [
      'From Isolated Departments to High-Trust Research Clusters',
      'Stewarding Philanthropic Capital for Long-Horizon Inquiry',
    ],
    impactNote: 'Illustrative scope: Coordinated ₹120 Cr in cumulative grants and fellowship endowments.',
  },
  {
    id: 'executive-ed',
    index: '04',
    title: 'Executive Education & Faculty Development',
    summary:
      'Mentoring academic deans, department chairs, and senior civil servants through structured leadership institutes and peer coaching.',
    frameworks: [
      'Mid-career faculty leadership academies & sabbatical planning',
      'Case-method executive seminars for public-sector leaders',
      'Succession planning for provosts, deans, and center directors',
    ],
    keynotes: [
      'Leading Scholars: The Art of Collegial Decision-Making',
      'Preparing University Leaders for Geopolitical Shifts',
    ],
    impactNote: 'Illustrative scope: Over 640 administrators and senior civil servants mentored since 2012.',
  },
  {
    id: 'diplomacy',
    index: '05',
    title: 'Global Academic Diplomacy',
    summary:
      'Negotiating equitable cross-border partnerships, joint-degree pathways, and international research mobility agreements.',
    frameworks: [
      'Reciprocal joint-degree & cotutelle doctoral agreements',
      'Regional faculty exchange networks & summer colloquia',
      'Cross-border academic collaboration & mobility guidelines',
    ],
    keynotes: [
      'Beyond MoUs: Building Living International University Alliances',
      'The Shifting Geography of Global Scholarly Collaboration',
    ],
    impactNote: 'Illustrative scope: Established 18 active bilateral and multilateral university partnerships.',
  },
  {
    id: 'digital-ethics',
    index: '06',
    title: 'Digital Pedagogy & AI Governance',
    summary:
      'Guiding universities on responsible adoption of AI in research, assessment integrity, and multilingual open-access learning.',
    frameworks: [
      'Institutional AI literacy & academic integrity policies',
      'Blended seminar design balancing digital tools with mentorship',
      'Public-interest algorithmic auditing curricula',
    ],
    keynotes: [
      'Scholarship in the Age of Generative Systems',
      'Human Judgment as the Anchor of Modern Higher Education',
    ],
    impactNote: 'Illustrative scope: Co-authored AI ethics guidance piloted by 4 municipal departments.',
  },
];

export const INQUIRY_TYPES = [
  'Keynote & Convocation Address',
  'Board Advisory & Governance Consulting',
  'Research Collaboration & Visiting Fellowship',
  'Executive Education & Leadership Workshop',
  'Media & Academic Press Inquiry',
] as const;
