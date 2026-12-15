import codolio from './data/codolio.json'

export type Track = 'Software' | 'Data Science' | 'Quant'
export type CardColor = 'blue' | 'ink' | 'yellow' | 'magenta' | 'green' | 'orange'

/** fit 'contain' keeps a whole chart in view; apps and terminals fill the frame from the top left. */
export type Shot = { src: string; alt: string; credit?: string; fit?: 'contain'; dark?: boolean }

export type Project = {
  title: string
  date: string
  blurb: string
  track: Track
  tags: [string, string]
  repo: string
  live?: string
  color: CardColor
  shot: Shot & { label: string }
}

export type Org = {
  name: string
  repo: string
  logo: string
  site: string
  shot: Shot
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
  // To use your own pictures, overwrite these files in public/photos (portrait, about 4:5).
  heroPhotos: [
    { src: asset('photos/cat-1.jpg'), caption: 'cat' },
    { src: asset('photos/me-1.jpg'), caption: 'me' },
    { src: asset('photos/me-2.jpg'), caption: 'me again' },
    { src: asset('photos/cat-2.jpg'), caption: 'another cat' },
  ],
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
    shot: { src: asset('shots/reposcout.webp'), alt: 'RepoScout home page with tools to ask about code, find code and review a pull request', label: 'reposcout-1.onrender.com' },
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
    shot: { src: asset('shots/second-life.webp'), alt: 'Second Life start page with returns desk, buyer and seller views', label: 'amazon-hackon.vercel.app' },
  },
  {
    title: 'PrecisionRAG',
    date: 'Oct 3, 2026',
    blurb: 'Hybrid dense + BM25 search with cross-encoder reranking over 500K MS MARCO passages in Qdrant. MRR@10 went from 0.58 to 0.67 at 168 ms p95.',
    track: 'Data Science',
    tags: ['RAG', 'Retrieval'],
    repo: 'https://github.com/justpriyanshu/Precision-RAG',
    color: 'yellow',
    shot: { src: asset('shots/precision-rag.webp'), alt: 'PrecisionRAG results page comparing dense search with hybrid search and reranking', label: 'PrecisionRAG results' },
  },
  {
    title: 'Stacking & Blending for Fraud',
    date: 'Nov 29, 2026',
    blurb: 'Do ensembles beat one good LightGBM at catching card fraud? On IEEE-CIS the best blend scores 0.529 PR-AUC against 0.526. Barely, and the bootstrap says so.',
    track: 'Data Science',
    tags: ['ML', 'Evaluation'],
    repo: 'https://github.com/justpriyanshu/Stacking-and-Blending-for-Financial-fraud-Detection',
    color: 'magenta',
    shot: { src: asset('shots/fraud.webp'), alt: 'Chart of each model’s PR-AUC difference from LightGBM with bootstrap intervals', label: 'figB6_comparison.png', fit: 'contain' },
  },
  {
    title: 'Volatility Forecasting',
    date: 'Jul 10, 2026',
    blurb: 'EWMA and GARCH(1,1) written from scratch and fit by maximum likelihood, with multi-step forecasts and a parametric Value-at-Risk calculator on top.',
    track: 'Quant',
    tags: ['Risk', 'Time Series'],
    repo: 'https://github.com/justpriyanshu/Volatility-forecasting',
    color: 'green',
    shot: { src: asset('shots/volatility.webp'), alt: 'Charts of simulated returns and of GARCH, EWMA and realized volatility', label: 'volatility_comparison.png', fit: 'contain' },
  },
  {
    title: 'Limit Order Book',
    date: 'Jul 10, 2026',
    blurb: 'An exchange matching engine in pure Python: price-time priority, market sweeps and O(log n) lazy cancels on two heaps.',
    track: 'Quant',
    tags: ['Microstructure', 'Python'],
    repo: 'https://github.com/justpriyanshu/Limit-order-Book',
    color: 'orange',
    shot: { src: asset('shots/order-book.webp'), alt: 'Terminal output of the order book demo matching trades', label: 'demo.py', dark: true },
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
 * the numbers live in data/codolio.json. Refresh them with `npm run codolio`.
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

const platform = (name: string, url: string, color: string, d: (typeof codolio.platforms)[keyof typeof codolio.platforms]): Platform => ({
  name, url, color, handle: d.handle, solved: d.solved, rating: d.rating, max: d.max, history: d.history,
})

const { leetcode, geeksforgeeks } = codolio.platforms
const sum = (of: (p: (typeof codolio.platforms)[keyof typeof codolio.platforms]) => number) =>
  Object.values(codolio.platforms).reduce((n, p) => n + of(p), 0)
const dsa = (level: 'easy' | 'medium' | 'hard') => leetcode[level] + geeksforgeeks[level]

export const coding = {
  asOf: codolio.asOf,
  profile: 'https://codolio.com/profile/priyanshu3011',
  solved: sum((p) => p.solved),
  contests: sum((p) => p.history.length),
  activeDays: codolio.activeDays,
  maxStreak: codolio.maxStreak,
  platforms: [
    platform('Codeforces', 'https://codeforces.com/profile/Priyanshu3011', 'var(--ca-cyan)', codolio.platforms.codeforces),
    platform('LeetCode', 'https://leetcode.com/u/Priyanshu3011', 'var(--ca-yellow-soft)', codolio.platforms.leetcode),
    platform('CodeChef', 'https://www.codechef.com/users/priyanshu3011', 'var(--ca-mint)', codolio.platforms.codechef),
    platform('GeeksforGeeks', 'https://www.geeksforgeeks.org/user/priyanshur11ds', 'var(--ca-pink-soft)', codolio.platforms.geeksforgeeks),
  ],
  // LeetCode + GeeksforGeeks, as Codolio groups them
  difficulty: [
    { label: 'Easy', count: dsa('easy') },
    { label: 'Medium', count: dsa('medium') },
    { label: 'Hard', count: dsa('hard') },
  ],
}
