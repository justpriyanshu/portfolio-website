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

export type Org = {
  name: string
  repo: string
  logo: string
  site: string
  shot: { src: string; alt: string; credit?: string }
  blurb: string
  tags: [string, string]
  color: CardColor
}

export type Social = {
  label: 'GitHub' | 'LinkedIn' | 'Codeforces' | 'Codolio'
  url: string
  color: string
}

/** light: white lettering, for the dark flag colours. */
export type Flag = { short: string; long: string; color: string; light?: boolean }

export type Tool = { name: string; logo: string }
/** also: skills with no logo of their own, listed under the tiles. */
export type ToolGroup = { title: string; color: string; tools: Tool[]; also: string[] }

const asset = (p: string) => `${import.meta.env.BASE_URL}${p}`

export const site = {
  name: 'Priyanshu Ranjan',
  first: 'Priyanshu',
  role: 'SDE · Data · Quant',
  roleLong: 'SDE · Data Science · Quant',
  location: 'Ranchi, India',
  status: 'Open to internships',
  heroTitle: 'I build software and models that hold up to scrutiny.',
  notes: [
    { text: 'ships real code', color: 'var(--ca-purple)' },
    { text: 'minds the stats', color: 'var(--ca-yellow-soft)' },
  ],
  bio: 'I’m an MSc student in Quantitative Economics and Data Science at BIT Mesra, and I like problems where the code, the maths and the data all have to agree. I write backend and retrieval systems, test models until they confess, and send fixes upstream to OpenStreetMap’s Nominatim and Kiwix.',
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

export const flags: Flag[] = [
  { short: 'SDE', long: 'software', color: 'var(--ca-yellow)' },
  { short: 'ML', long: 'machine learning', color: 'var(--ca-blue)', light: true },
  { short: 'DATA', long: 'data science', color: 'var(--ca-mint)' },
  { short: 'QUANT', long: 'finance & risk', color: 'var(--ca-ink)', light: true },
  { short: 'RAG', long: 'search & retrieval', color: 'var(--ca-orange)' },
  { short: 'STATS', long: 'econometrics', color: 'var(--ca-pink-soft)' },
]

const tool = (name: string, logo: string): Tool => ({ name, logo: asset(`logos/tech/${logo}.svg`) })

export const toolbox: ToolGroup[] = [
  {
    title: 'Languages & core CS',
    color: 'var(--ca-yellow)',
    tools: [
      tool('Python', 'python'),
      tool('C++', 'cplusplus'),
      tool('C', 'c'),
      tool('TypeScript', 'typescript'),
      tool('JavaScript', 'javascript'),
      tool('SQL', 'sql'),
    ],
    also: ['PL/pgSQL', 'Data structures & algorithms', 'OOP', 'DBMS', 'Computer networks'],
  },
  {
    title: 'Web & backend',
    color: 'var(--ca-magenta)',
    tools: [
      tool('FastAPI', 'fastapi'),
      tool('Django', 'django'),
      tool('React', 'react'),
      tool('Node.js', 'nodejs'),
      tool('REST APIs', 'rest'),
      tool('Tailwind CSS', 'tailwindcss'),
    ],
    also: ['Express', 'Serverless', 'Pydantic', 'Streamlit', 'LLM integration'],
  },
  {
    title: 'Machine learning & AI',
    color: 'var(--ca-green)',
    tools: [
      tool('PyTorch', 'pytorch'),
      tool('scikit-learn', 'scikitlearn'),
      tool('LightGBM', 'lightgbm'),
      tool('Hugging Face', 'huggingface'),
      tool('Ollama', 'ollama'),
      tool('Qdrant', 'qdrant'),
    ],
    also: ['RAG', 'Hybrid search', 'Computer vision', 'Sentence-Transformers', 'BERTopic', 'RAGAS', 'Groq API'],
  },
  {
    title: 'Data & statistics',
    color: 'var(--ca-blue)',
    tools: [
      tool('pandas', 'pandas'),
      tool('NumPy', 'numpy'),
      tool('SciPy', 'scipy'),
      tool('statsmodels', 'statsmodels'),
      tool('Matplotlib', 'matplotlib'),
      tool('Jupyter', 'jupyter'),
    ],
    also: ['Time series', 'Hypothesis testing', 'Bootstrap inference', 'Forecast evaluation'],
  },
  {
    title: 'Databases & cloud',
    color: 'var(--ca-orange)',
    tools: [
      tool('PostgreSQL', 'postgresql'),
      tool('SQLite', 'sqlite'),
      tool('DynamoDB', 'dynamodb'),
      tool('AWS', 'amazonwebservices'),
      tool('Docker', 'docker'),
      tool('Render', 'render'),
    ],
    also: ['AWS Lambda', 'S3', 'Rekognition', 'pgvector'],
  },
  {
    title: 'Tools',
    color: 'var(--ca-purple)',
    tools: [
      tool('Git', 'git'),
      tool('GitHub Actions', 'githubactions'),
      tool('Linux', 'linux'),
      tool('pytest', 'pytest'),
      tool('Vite', 'vitejs'),
      tool('Qt 6', 'qt'),
    ],
    also: ['CI/CD', 'Vitest', 'Playwright', 'libtorrent'],
  },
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
    site: 'https://nominatim.openstreetmap.org/',
    shot: { src: asset('shots/nominatim.webp'), alt: 'Nominatim showing the Eiffel Tower outlined on a map', credit: '© OpenStreetMap contributors' },
    blurb: 'The search engine behind OpenStreetMap. I work on how places get their categories and ranks, and fixed structured postcode search.',
    tags: ['Python', 'PL/pgSQL'],
    color: 'blue',
  },
  {
    name: 'Kiwix',
    repo: 'kiwix/kiwix-desktop',
    logo: asset('logos/kiwix.png'),
    site: 'https://kiwix.org/',
    shot: { src: asset('shots/kiwix.webp'), alt: 'Kiwix Desktop listing offline copies of Wikipedia to download' },
    blurb: 'An offline reader for Wikipedia and other sites. I worked on how it identifies itself to download servers and how it picks a text-to-speech voice.',
    tags: ['C++', 'Qt 6'],
    color: 'ink',
  },
  {
    name: 'Photon',
    repo: 'komoot/photon',
    logo: asset('logos/komoot.png'),
    site: 'https://photon.komoot.io/',
    shot: { src: asset('shots/photon.webp'), alt: 'Photon suggesting places while Berlin is typed into its search box', credit: '© OpenStreetMap contributors' },
    blurb: 'An open-source geocoder for OpenStreetMap data. I connected it to the categories that Nominatim now stores.',
    tags: ['Java', 'Geocoding'],
    color: 'yellow',
  },
  {
    name: '3D Model Repo',
    repo: 'fossgis/3dmr',
    logo: asset('logos/fossgis.png'),
    site: 'https://3dmr.eu/',
    shot: { src: asset('shots/3dmr.webp'), alt: '3D Model Repository home page with cards for building models' },
    blurb: 'A library of 3D models for OpenStreetMap. I made search filters work together and gave them a proper filter bar.',
    tags: ['Python', 'Django'],
    color: 'magenta',
  },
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
