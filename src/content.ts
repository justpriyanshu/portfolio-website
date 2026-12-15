import codolio from './data/codolio.json'

export type Track = 'Software' | 'Data Science' | 'Quant'
export type CardColor = 'blue' | 'ink' | 'yellow' | 'magenta' | 'green' | 'orange'
export type Panel = 'terminal' | 'pipeline' | 'rag-table' | 'fraud-table' | 'vol-curve' | 'order-book'

export type Project = {
  title: string
  date: string
  blurb: string
  track: Track
  tags: [string, string]
  repo: string
  live?: string
  color: CardColor
  panel: Panel
}

export type PR = {
  repo: string
  number: number
  title: string
  url: string
  status: 'merged' | 'review'
}

export type Org = {
  name: string
  repo: string
  logo: string
  blurb: string
  tags: [string, string]
  color: CardColor
}

export type Social = {
  label: 'GitHub' | 'LinkedIn' | 'Codeforces' | 'Codolio'
  url: string
  color: string
}

export type Skill = { label: string; color: string; emoji: [string, string]; dark: boolean }

const asset = (p: string) => `${import.meta.env.BASE_URL}${p}`

export const site = {
  name: 'Priyanshu Ranjan',
  first: 'Priyanshu',
  role: 'SDE · Data · Quant',
  roleLong: 'SDE · Data Science · Quant',
  location: 'Ranchi, India',
  status: 'Open to internships and good problems',
  heroTitle: ['I build software', 'and models that hold up', 'to scrutiny.'] as [string, string, string],
  notes: [
    { text: 'ships real code', color: 'var(--ca-purple)' },
    { text: 'minds the stats', color: 'var(--ca-yellow-soft)' },
  ],
  bioBadge: "what's up",
  bio: [
    "I'm an MSc student in Quantitative Economics and Data Science at BIT Mesra, and I like problems where the code, the maths and the data all have to agree.",
    'I write backend and retrieval systems, test models until they confess, and send fixes upstream to OpenStreetMap’s Nominatim and Kiwix.',
  ] as [string, string],
  bioEmoji: ['✨', '📈'] as [string, string],
  email: 'priyanshuranjan055@gmail.com',
  avatar: asset('avatar.jpg'),
  heroPhotos: [asset('photos/desk.jpg'), asset('photos/workspace.jpg')] as [string, string],
  polaroids: [
    { src: asset('photos/desk.jpg'), caption: '2026' },
    { src: asset('photos/workspace.jpg'), caption: 'my workspace' },
  ] as const,
  contactNote: 'Open to SDE, data science and quant internships, and good conversations about hard problems.',
  contactBlurb: 'Got a project, an internship, or a hard problem? Send it over. I read every message.',
}

export const socials: Social[] = [
  { label: 'GitHub', url: 'https://github.com/justpriyanshu', color: 'var(--ca-yellow)' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/priyanshu-ranjan-a83718286/', color: 'var(--ca-magenta)' },
  { label: 'Codeforces', url: 'https://codeforces.com/profile/priyanshu3011', color: 'var(--ca-green)' },
  { label: 'Codolio', url: 'https://codolio.com/profile/priyanshu3011', color: 'var(--ca-cyan)' },
]

export const skills: Skill[] = [
  { label: 'Software Engineering', color: 'var(--ca-yellow)', emoji: ['⚙️', '💻'], dark: false },
  { label: 'Machine Learning', color: 'var(--ca-green)', emoji: ['🤖', '🧠'], dark: true },
  { label: 'Quant Finance', color: 'var(--ca-magenta)', emoji: ['📈', '🎲'], dark: true },
  { label: 'Retrieval & NLP', color: 'var(--ca-blue)', emoji: ['🔎', '📚'], dark: false },
  { label: 'Statistics', color: 'var(--ca-orange)', emoji: ['📊', '🧮'], dark: false },
  { label: 'Open Source', color: 'var(--ca-ink)', emoji: ['🌍', '🧩'], dark: true },
]

export const stack: string[] = [
  'Python', 'C++', 'C', 'SQL', 'TypeScript',
  'FastAPI', 'Django', 'React', 'Node.js', 'AWS',
  'PyTorch', 'scikit-learn', 'LightGBM', 'statsmodels',
  'PostgreSQL', 'Qdrant', 'Docker', 'Git', 'GitHub Actions', 'Linux',
]

export const education = [
  { title: 'Integrated MSc, Quantitative Economics & Data Science', place: 'Birla Institute of Technology, Mesra', period: '2023 – 2028' },
  { title: 'Senior Secondary (Class XII), CBSE', place: 'ABPS, Rehla', period: '2022' },
  { title: 'Secondary (Class X), CBSE', place: 'R.K. Public School, Garhwa', period: '2020' },
]

export const projects: Project[] = [
  {
    title: 'RepoScout',
    date: 'Oct 15, 2026',
    blurb: 'Ask questions about any codebase and get answers cited to file and line, plus AI review on pull requests. Hybrid search lifted recall@5 from 0.55 to 0.80.',
    track: 'Software',
    tags: ['AI Tooling', 'Dev Tools'],
    repo: 'https://github.com/justpriyanshu/reposcout',
    live: 'https://reposcout-1.onrender.com/',
    color: 'blue',
    panel: 'terminal',
  },
  {
    title: 'Second Life Commerce',
    date: 'Jun 13, 2026',
    blurb: 'A returns-to-resale platform built for Amazon HackOn 6.0. Rekognition grades item condition 0–100 and routes each return to resale, refurbishment or recycling.',
    track: 'Software',
    tags: ['Full-stack', 'AWS'],
    repo: 'https://github.com/AnujNayak108/Second_Life_Commerce',
    live: 'https://amazon-hackon.vercel.app/',
    color: 'ink',
    panel: 'pipeline',
  },
  {
    title: 'PrecisionRAG',
    date: 'Oct 3, 2026',
    blurb: 'Hybrid dense + BM25 search with cross-encoder reranking over 500K MS MARCO passages in Qdrant. MRR@10 went from 0.61 to 0.72 at 191 ms p95.',
    track: 'Data Science',
    tags: ['RAG', 'Retrieval'],
    repo: 'https://github.com/justpriyanshu/Precision-RAG',
    color: 'yellow',
    panel: 'rag-table',
  },
  {
    title: 'Stacking & Blending for Fraud',
    date: 'Nov 29, 2026',
    blurb: 'Do ensembles beat one good LightGBM at catching card fraud? On IEEE-CIS the best blend scores 0.529 PR-AUC against 0.526. Barely, and the bootstrap says so.',
    track: 'Data Science',
    tags: ['ML', 'Evaluation'],
    repo: 'https://github.com/justpriyanshu/Stacking-and-Blending-for-Financial-fraud-Detection',
    color: 'magenta',
    panel: 'fraud-table',
  },
  {
    title: 'Volatility Forecasting',
    date: 'Jul 10, 2026',
    blurb: 'EWMA and GARCH(1,1) written from scratch and fit by maximum likelihood, with multi-step forecasts and a parametric Value-at-Risk calculator on top.',
    track: 'Quant',
    tags: ['Risk', 'Time Series'],
    repo: 'https://github.com/justpriyanshu/Volatility-forecasting',
    color: 'green',
    panel: 'vol-curve',
  },
  {
    title: 'Limit Order Book',
    date: 'Jul 10, 2026',
    blurb: 'An exchange matching engine in pure Python: price-time priority, market sweeps and O(log n) lazy cancels on two heaps.',
    track: 'Quant',
    tags: ['Microstructure', 'Python'],
    repo: 'https://github.com/justpriyanshu/Limit-order-Book',
    color: 'orange',
    panel: 'order-book',
  },
]

export const orgs: Org[] = [
  {
    name: 'Nominatim',
    repo: 'osm-search/Nominatim',
    logo: asset('logos/nominatim.png'),
    blurb: 'The search engine behind OpenStreetMap. I work on how places get their categories and ranks, and fixed structured postcode search.',
    tags: ['Python', 'PL/pgSQL'],
    color: 'blue',
  },
  {
    name: 'Kiwix',
    repo: 'kiwix/kiwix-desktop',
    logo: asset('logos/kiwix.png'),
    blurb: 'An offline reader for Wikipedia and other sites. I worked on how it identifies itself to download servers and how it picks a text-to-speech voice.',
    tags: ['C++', 'Qt 6'],
    color: 'ink',
  },
  {
    name: 'Photon',
    repo: 'komoot/photon',
    logo: asset('logos/komoot.png'),
    blurb: 'An open-source geocoder for OpenStreetMap data. I connected it to the categories that Nominatim now stores.',
    tags: ['Java', 'Geocoding'],
    color: 'yellow',
  },
  {
    name: '3D Model Repo',
    repo: 'fossgis/3dmr',
    logo: asset('logos/fossgis.png'),
    blurb: 'A library of 3D models for OpenStreetMap. I made search filters work together and gave them a proper filter bar.',
    tags: ['Python', 'Django'],
    color: 'magenta',
  },
]

const pr = (repo: string, number: number, title: string, status: PR['status'] = 'merged'): PR => ({
  repo, number, title, status, url: `https://github.com/${repo}/pull/${number}`,
})

export const prs: PR[] = [
  pr('osm-search/Nominatim', 4177, 'Drop excluded highway and boundary categories before ranking'),
  pr('osm-search/Nominatim', 4203, 'Add categories for all fallback tags like building and landuse'),
  pr('osm-search/Nominatim', 4224, 'Fix joining of words in structured postcode search'),
  pr('osm-search/Nominatim', 4260, 'Reset a linked place’s categories along with its name and extratags'),
  pr('osm-search/Nominatim', 4262, 'Fix file extension of the waterways BDD feature file'),
  pr('komoot/photon', 1151, 'Import categories from Nominatim’s categories column'),
  pr('kiwix/kiwix-desktop', 1631, 'Set a libtorrent user agent for downloads'),
  pr('kiwix/kiwix-desktop', 1636, 'Use the ZIM’s ISO 639-3 code directly for the TTS language', 'review'),
  pr('fossgis/3dmr', 105, 'Combine query, tag and category filters in search; keep them across pages'),
  pr('fossgis/3dmr', 106, 'Add a category and tag filter bar below the navbar'),
]

/**
 * Problem-solving stats. Snapshot of https://codolio.com/profile/priyanshu3011;
 * per-platform numbers and contest history live in data/codolio.json.
 */
export type Contest = { t: number; rating: number; name: string }
export type Platform = {
  name: string
  url: string
  handle: string
  color: string
  solved: number
  rating: number | null
  max: number | null
  history: Contest[]
}

const platform = (name: string, url: string, color: string, d: (typeof codolio)[keyof typeof codolio]): Platform => ({
  name, url, color, handle: d.handle, solved: d.solved, rating: d.rating, max: d.max, history: d.history,
})

export const coding = {
  asOf: '15 Dec 2026',
  profile: 'https://codolio.com/profile/priyanshu3011',
  solved: 646,
  contests: 88,
  activeDays: 299,
  maxStreak: 24,
  platforms: [
    platform('Codeforces', 'https://codeforces.com/profile/Priyanshu3011', 'var(--ca-cyan)', codolio.codeforces),
    platform('LeetCode', 'https://leetcode.com/u/Priyanshu3011', 'var(--ca-yellow-soft)', codolio.leetcode),
    platform('CodeChef', 'https://www.codechef.com/users/priyanshu3011', 'var(--ca-mint)', codolio.codechef),
    platform('GeeksforGeeks', 'https://www.geeksforgeeks.org/user/priyanshur11ds', 'var(--ca-pink-soft)', codolio.geeksforgeeks),
  ],
  // LeetCode + GeeksforGeeks, as Codolio groups them
  difficulty: [
    { label: 'Easy', count: 71 },
    { label: 'Medium', count: 148 },
    { label: 'Hard', count: 12 },
  ],
  topics: [
    { label: 'Arrays', count: 116 },
    { label: 'Dynamic programming', count: 35 },
    { label: 'Hash maps & sets', count: 34 },
    { label: 'BFS', count: 27 },
    { label: 'DFS', count: 26 },
    { label: 'Strings', count: 25 },
    { label: 'Two pointers', count: 22 },
    { label: 'Binary search', count: 22 },
  ],
}
