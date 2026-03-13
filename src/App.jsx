import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from 'react'
import { nanoid } from 'nanoid'
import html2canvas from 'html2canvas'
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const INDUSTRIES = [
  'Space Tourism',
  'Mental Health',
  'Urban Farming',
  'Pet Care',
  'eSports',
  'Elder Care',
  'Gig Economy',
  'Climate Tech',
  'EdTech',
  'FinTech',
  'FoodTech',
  'LegalTech',
  'FashionTech',
  'BioTech',
  'AR/VR',
  'Sleep Science',
  'Creator Economy',
  'Web3 Gaming',
  'Quantum Computing',
  'Neurotech',
  'Longevity',
  'Micro-mobility',
  'Digital Nomads',
  'Femtech',
]

const PROBLEMS = [
  'loneliness',
  'decision fatigue',
  'skill gaps',
  'food waste',
  'sleep disorders',
  'financial illiteracy',
  'commute stress',
  'creative blocks',
  'social anxiety',
  'language barriers',
  'information overload',
  'sustainability guilt',
  'burnout',
  'healthcare access',
  'housing unaffordability',
  'digital addiction',
  'career stagnation',
  'trust deficits',
  'memory loss',
  'chronic pain',
]

const TECHNOLOGIES = [
  'AI/ML',
  'Blockchain',
  'IoT sensors',
  'Computer Vision',
  'Voice AI',
  'AR overlays',
  'Wearables',
  'Drones',
  'Digital Twins',
  'Generative AI',
  'Biometrics',
  'Edge Computing',
  'CRISPR',
  'Brain-Computer Interface',
  'Spatial Computing',
  'Quantum Encryption',
  'Synthetic Data',
  'Robotics',
]

const REVENUE_MODELS = [
  'SaaS subscription ($29/mo)',
  'Marketplace commission (12%)',
  'Freemium + Pro tier',
  'B2B Enterprise ($50K/yr)',
  'Data licensing',
  'Pay-per-use API',
  'White-label platform',
  'Token economy',
  'Insurance partnership',
  'Outcome-based pricing',
]

const USER_PERSONAS = [
  { type: 'Gen Z urbanites', emoji: '🏙️', size: '2.5B' },
  { type: 'Remote workers', emoji: '💻', size: '1.2B' },
  { type: 'Small business owners', emoji: '🏪', size: '400M' },
  { type: 'Healthcare professionals', emoji: '🏥', size: '60M' },
  { type: 'College students', emoji: '🎓', size: '220M' },
  { type: 'Senior citizens', emoji: '👴', size: '1B' },
  { type: 'Freelancers', emoji: '✏️', size: '1.5B' },
  { type: 'Parents of toddlers', emoji: '👶', size: '150M' },
  { type: 'Climate activists', emoji: '🌿', size: '300M' },
  { type: 'Athletes & biohackers', emoji: '💪', size: '180M' },
]

const ADJECTIVES = [
  'Flux',
  'Nova',
  'Spark',
  'Drift',
  'Echo',
  'Prism',
  'Zest',
  'Halo',
  'Bolt',
  'Aura',
  'Forge',
  'Apex',
  'Nimbus',
  'Surge',
  'Warp',
]

const DIFFICULTIES = ['Easy', 'Medium', 'Hard', 'Moonshot']

const FUNDING_OPTIONS = [500, 750, 1200, 2000, 5000]

const STORAGE_KEYS = {
  STATE: 'ideaforge:v2:state',
  COUNTER: 'ideaforge:v2:counter',
}

const IdeaForgeContext = createContext(null)

const pickRandom = (arr) => arr[Math.floor(Math.random() * arr.length)]

const formatIdeaName = (adjective, industry) => {
  const trimmed = industry.replace(/\s/g, '')
  const stem = trimmed.slice(0, Math.max(4, Math.min(6, trimmed.length)))
  const capitalizedStem = stem.charAt(0).toUpperCase() + stem.slice(1)
  return `${adjective}${capitalizedStem}`
}

const buildIdea = (overrides = {}) => {
  const industry = overrides.industry ?? pickRandom(INDUSTRIES)
  const problem = overrides.problem ?? pickRandom(PROBLEMS)
  const technology = overrides.technology ?? pickRandom(TECHNOLOGIES)
  const adjective = pickRandom(ADJECTIVES)
  const revenueModel = pickRandom(REVENUE_MODELS)
  const targetUsers = pickRandom(USER_PERSONAS)
  const marketSize = `$${Math.floor(Math.random() * 900 + 50)}B`
  const fundingTarget = `$${pickRandom(FUNDING_OPTIONS)}K`
  const difficulty = pickRandom(DIFFICULTIES)
  const viralScore = Math.floor(Math.random() * 40 + 60)
  const name = formatIdeaName(adjective, industry)

  const problemText = `Today’s ${industry.toLowerCase()} landscape quietly bleeds value to ${problem}. People feel this every day as compounding micro-frictions, abandoned workflows, and a constant sense that they’re falling behind.`
  const solutionText = `${name} fuses ${technology.toLowerCase()} with behavior-aware design to intercept those moments in real time. It turns ${problem} into a measurable, optimizable signal—and then steadily erases it through personalized nudges, automation, and networked intelligence.`

  const personaLine = `${targetUsers.emoji} ${targetUsers.type} represent roughly ${targetUsers.size} people who already feel this pain in their wallets, calendars, and inboxes.`

  const moat = [
    `First to combine ${technology.toLowerCase()} with ${industry.toLowerCase()} at consumer scale.`,
    `Network effects: every user interaction sharpens how we attack ${problem}, compounding defensibility.`,
    `Proprietary ${technology.toLowerCase()}-native dataset that turns messy behavior into a clean, ownable signal.`,
  ]

  const comparables = [
    'Duolingo',
    'Calm',
    'Notion',
    'Figma',
    'Airbnb',
    'Stripe',
    'Tinder',
    'Spotify',
    'Uber',
    'Slack',
  ]

  const similarCompanies = Array.from({ length: 3 }).map(() => {
    const a = pickRandom(comparables)
    let b = pickRandom(comparables)
    if (b === a) {
      b = pickRandom(comparables.filter((x) => x !== a))
    }
    return `If ${a} and ${b} had a baby`
  })

  const createdAt = new Date().toISOString()

  return {
    id: nanoid(),
    name,
    tagline: `"${technology} meets ${industry} — killing ${problem}"`,
    industry,
    problem,
    technology,
    revenueModel,
    targetUsers,
    marketSize,
    fundingTarget,
    difficulty,
    viralScore,
    createdAt,
    personaLine,
    problemText,
    solutionText,
    moat,
    similarCompanies,
  }
}

const buildPitch = (idea) => {
  if (!idea) return ''

  return [
    `> ${idea.name} // 30-second founder pitch`,
    '',
    `We’re building ${idea.tagline.replace(/(^"|"$)/g, '')}.`,
    `Right now, ${idea.targetUsers.type.toLowerCase()} wrestle with ${idea.problem}, wasting time, attention, and money in the process.`,
    `${idea.name} blends ${idea.technology.toLowerCase()} with sharp product design to anticipate intent, remove friction, and close the loop from insight to action.`,
    `We start with ${idea.revenueModel.toLowerCase()} going after a ${idea.marketSize} opportunity in ${idea.industry.toLowerCase()}.`,
    `If we execute, ${idea.industry.toLowerCase()} stops feeling like work and starts feeling like an intelligent co-pilot that quietly deletes ${idea.problem}.`,
  ].join('\n')
}

const initialState = {
  idea: null,
  history: [],
  ideaNumber: 1,
  filters: {
    industry: 'any',
    problem: 'any',
    technology: 'any',
  },
  totalGeneratedToday: 0,
  dailyDate: '',
}

const reducer = (state, action) => {
  switch (action.type) {
    case 'HYDRATE':
      return { ...state, ...action.payload }
    case 'SET_FILTER':
      return {
        ...state,
        filters: { ...state.filters, [action.key]: action.value },
      }
    case 'GENERATE_IDEA': {
      const override = {}
      if (state.filters.industry !== 'any') override.industry = state.filters.industry
      if (state.filters.problem !== 'any') override.problem = state.filters.problem
      if (state.filters.technology !== 'any') override.technology = state.filters.technology

      const nextIdea = buildIdea(override)

      const nextHistory = [nextIdea, ...state.history].slice(0, 10)

      const today = new Date().toISOString().slice(0, 10)
      const base =
        state.dailyDate && state.dailyDate === today && state.totalGeneratedToday
          ? state.totalGeneratedToday
          : Math.floor(Math.random() * 3000) + 1500

      return {
        ...state,
        idea: nextIdea,
        history: nextHistory,
        ideaNumber: state.ideaNumber + 1,
        totalGeneratedToday: base + 1,
        dailyDate: today,
      }
    }
    case 'RESTORE_IDEA':
      return {
        ...state,
        idea: action.idea,
      }
    default:
      return state
  }
}

const useIdeaForge = () => {
  const ctx = useContext(IdeaForgeContext)
  if (!ctx) throw new Error('useIdeaForge must be used within provider')
  return ctx
}

const Header = () => {
  const { totalGeneratedToday } = useIdeaForge()

  return (
    <motion.header
      layout
      className="sticky top-4 z-20 mb-6 flex items-center justify-between gap-6 rounded-2xl border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface)_80%,transparent)]/90 px-4 py-3 backdrop-blur-xl sm:px-6"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className="flex items-center gap-4">
        <div className="relative flex items-center">
          <span className="if-heading text-2xl font-black tracking-[0.3em] text-[var(--amber)] sm:text-3xl">
            IDEAFORGE
          </span>
          <span className="ml-3 rounded-full border border-[var(--amber)]/40 bg-[var(--surface-2)] px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-[var(--amber)]">
            v2.0
          </span>
        </div>
        <span className="hidden border-l border-[var(--border)] pl-4 text-xs text-[var(--muted)] sm:inline-block">
          <span className="if-serif text-[var(--amber)]">
            Randomized, overconfident, and mildly dangerous.
          </span>
        </span>
      </div>

      <div className="flex items-center gap-3 text-xs sm:text-sm">
        <div className="flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-2)]/60 px-3 py-1 if-code">
          <span className="inline-flex h-2 w-2 rounded-full bg-[var(--amber)]">
            <span className="m-auto h-2 w-2 animate-ping rounded-full bg-[var(--amber)]/70" />
          </span>
          <span className="uppercase tracking-[0.2em] text-[var(--muted)]">Today</span>
          <span className="text-[var(--amber)]">
            🔥 {totalGeneratedToday.toLocaleString()} ideas generated
          </span>
        </div>
      </div>
    </motion.header>
  )
}

const Hero = () => (
  <section className="grid gap-8 rounded-2xl border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface)_86%,transparent)] px-5 py-7 shadow-dramatic sm:px-8 sm:py-10 lg:grid-cols-[minmax(0,1fr)_320px]">
    <div className="space-y-5">
      <p className="if-heading text-[0.7rem] uppercase tracking-[0.3em] text-[var(--muted)]">
        Cyberpunk founder console
      </p>
      <h1 className="if-heading text-4xl font-black tracking-[0.18em] text-[var(--text)] sm:text-6xl lg:text-[4.7rem]">
        BUILD THE
        <br />
        NEXT{' '}
        <span className="if-serif text-[var(--amber)] drop-shadow-[0_0_20px_rgba(245,158,11,0.5)]">
          BIG THING
        </span>
        .
      </h1>
      <p className="if-serif max-w-xl text-base text-[var(--muted)] sm:text-lg">
        Random startup ideas engineered for the audacious. One tap, one universe of risk.
      </p>
    </div>

    <div className="flex flex-col justify-between gap-6">
      <div className="if-amber-divider" />
      <Ticker />
      <div className="flex flex-wrap items-center justify-between gap-3 text-[0.7rem] uppercase tracking-[0.18em] text-[var(--muted)]">
        <span className="if-code">
          SPACE to generate · ENTER to pitch · S to share · X to export
        </span>
      </div>
    </div>
  </section>
)

const Ticker = () => {
  const items = useMemo(
    () => [
      'UBER FOR PLANTS',
      'NETFLIX FOR DREAMS',
      'AIRBNB FOR SKILLS',
      'SPOTIFY FOR MOODS',
      'TINDER FOR CO-FOUNDERS',
    ],
    [],
  )

  return (
    <div className="if-ticker overflow-hidden rounded-full border border-[var(--amber)] bg-[var(--amber)] text-black">
      <div className="flex whitespace-nowrap text-xs font-black tracking-[0.3em] sm:text-sm">
        <motion.div
          className="flex"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 22, repeat: Number.POSITIVE_INFINITY, ease: 'linear' }}
        >
          {[...items, ...items, ...items].map((item, index) => (
            <span key={index} className="px-6 py-2 if-heading">
              {item} ·
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

const ControlPanel = () => {
  const { filters, setFilter, generateIdea } = useIdeaForge()

  const selectBase =
    'relative w-full appearance-none rounded-xl border border-[var(--border)] bg-[var(--surface-2)]/80 px-3 py-3 text-sm text-[var(--text)] outline-none transition focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]'

  const labelBase =
    'mb-1 text-[0.6rem] uppercase tracking-[0.24em] text-[var(--muted)] if-heading'

  return (
    <section className="grid gap-4 rounded-2xl border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface)_92%,transparent)] p-4 shadow-dramatic sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_220px] sm:p-6">
      <div>
        <p className={labelBase}>Industry</p>
        <div className="relative">
          <select
            className={`${selectBase} pr-9 if-code bg-[var(--surface-2)]`}
            value={filters.industry}
            onChange={(e) => setFilter('industry', e.target.value)}
          >
            <option value="any">Any Industry</option>
            {INDUSTRIES.map((i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-[var(--amber)]">
            ▾
          </span>
        </div>
      </div>

      <div>
        <p className={labelBase}>Problem</p>
        <div className="relative">
          <select
            className={`${selectBase} pr-9 if-code bg-[var(--surface-2)]`}
            value={filters.problem}
            onChange={(e) => setFilter('problem', e.target.value)}
          >
            <option value="any">Any Problem</option>
            {PROBLEMS.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-[var(--amber)]">
            ▾
          </span>
        </div>
      </div>

      <div>
        <p className={labelBase}>Technology</p>
        <div className="relative">
          <select
            className={`${selectBase} pr-9 if-code bg-[var(--surface-2)]`}
            value={filters.technology}
            onChange={(e) => setFilter('technology', e.target.value)}
          >
            <option value="any">Any Technology</option>
            {TECHNOLOGIES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-[var(--amber)]">
            ▾
          </span>
        </div>
      </div>

      <div className="flex flex-col justify-end gap-3">
        <button
          type="button"
          onClick={generateIdea}
          className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--amber)] px-4 py-4 text-lg font-black uppercase tracking-[0.22em] text-black shadow-[0_20px_40px_rgba(245,158,11,0.55)] transition hover:-translate-y-0.5 hover:shadow-[0_26px_60px_rgba(245,158,11,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] if-heading"
        >
          ⚡ Generate Idea
        </button>
        <div className="flex items-center justify-end gap-2 text-[0.65rem] uppercase tracking-[0.18em] text-[var(--muted)] if-heading">
          <span className="rounded border border-[var(--border)] bg-[var(--surface-2)] px-2 py-1 if-code text-[0.65rem]">
            SPACE
          </span>
          <span>to generate</span>
        </div>
      </div>
    </section>
  )
}

const difficultyColor = (difficulty) => {
  if (difficulty === 'Easy') return 'text-[var(--green)] border-[var(--green)]/50 bg-[var(--green)]/10'
  if (difficulty === 'Medium')
    return 'text-[var(--amber)] border-[var(--amber)]/60 bg-[var(--amber)]/10'
  if (difficulty === 'Hard') return 'text-[var(--red)] border-[var(--red)]/60 bg-[var(--red)]/10'
  return 'text-[var(--cyan)] border-[var(--cyan)]/70 bg-[var(--cyan)]/10'
}

const IdeaOutput = () => {
  const { idea, ideaNumber, cardRef } = useIdeaForge()

  if (!idea) return null

  const stats = [
    { label: 'Market Size', value: idea.marketSize },
    { label: 'Revenue Model', value: idea.revenueModel },
    {
      label: 'Target Users',
      value: `${idea.targetUsers.emoji} ${idea.targetUsers.type}`,
    },
    { label: 'Funding Target', value: idea.fundingTarget },
  ]

  const marketData = [
    { label: 'Market', value: parseInt(idea.marketSize.replace(/[^0-9]/g, ''), 10) || 100 },
    { label: 'Viral', value: idea.viralScore },
    {
      label: 'Difficulty',
      value: idea.difficulty === 'Moonshot' ? 100 : idea.difficulty === 'Hard' ? 80 : idea.difficulty === 'Medium' ? 60 : 40,
    },
  ]

  return (
    <LayoutGroup>
      <AnimatePresence mode="wait">
        <motion.section
          key={idea.id}
          ref={cardRef}
          layout
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface)_90%,black_10%)] p-5 shadow-dramatic sm:p-7 lg:p-8 if-card-corners"
        >
          <motion.div layout className="mb-5 flex items-center justify-between gap-4 text-xs if-code">
            <div className="flex items-center gap-3">
              <span className="rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-3 py-1 uppercase tracking-[0.18em] text-[var(--muted)]">
                IDEA #{String(ideaNumber).padStart(3, '0')}
              </span>
              <span className="rounded-full border border-[var(--border)] bg-black/60 px-3 py-1 text-[0.65rem] uppercase tracking-[0.18em] text-[var(--muted)]">
                {new Date(idea.createdAt).toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[0.65rem] uppercase tracking-[0.18em] ${difficultyColor(
                  idea.difficulty,
                )}`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                {idea.difficulty}
              </span>
              <div className="hidden items-center gap-2 text-[0.65rem] text-[var(--muted)] sm:flex">
                <span className="if-heading uppercase tracking-[0.22em]">Viral</span>
                <span className="text-[var(--amber)] if-code">
                  🔥 {idea.viralScore}/100
                </span>
              </div>
            </div>
          </motion.div>

          <div className="mb-6 space-y-2">
            <h2 className="if-heading text-4xl font-black tracking-[0.16em] text-[var(--amber)] drop-shadow-[0_0_25px_rgba(245,158,11,0.7)] sm:text-5xl lg:text-6xl">
              {idea.name}
            </h2>
            <p className="if-serif max-w-2xl text-base text-[var(--muted)] sm:text-lg">
              {idea.tagline}
            </p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs font-medium">
              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--amber)]/12 px-3 py-1 text-[var(--amber)]">
                <span aria-hidden="true">🏭</span> {idea.industry}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--red)]/12 px-3 py-1 text-[var(--red)]">
                <span aria-hidden="true">⚠️</span> {idea.problem}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--cyan)]/12 px-3 py-1 text-[var(--cyan)]">
                <span aria-hidden="true">⚙️</span> {idea.technology}
              </span>
            </div>
          </div>

          <div className="if-amber-divider mb-6" />

          <div className="grid gap-4 md:grid-cols-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface-2)]/70 px-3 py-3"
              >
                <span className="mb-1 text-[0.6rem] uppercase tracking-[0.22em] text-[var(--muted)] if-heading">
                  {s.label}
                </span>
                <span className="text-sm text-[var(--text)] if-heading">
                  {s.value}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-7 grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
            <div className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-[var(--red)]/60 bg-[var(--surface-2)]/80 p-4">
                  <p className="mb-1 text-[0.6rem] uppercase tracking-[0.22em] text-[var(--red)] if-heading">
                    The Problem
                  </p>
                  <p className="text-sm text-[var(--text)]">{idea.problemText}</p>
                </div>
                <div className="rounded-xl border border-[var(--green)]/60 bg-[var(--surface-2)]/80 p-4">
                  <p className="mb-1 text-[0.6rem] uppercase tracking-[0.22em] text-[var(--green)] if-heading">
                    The Solution
                  </p>
                  <p className="text-sm text-[var(--text)]">{idea.solutionText}</p>
                </div>
              </div>

              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)]/90 p-4">
                <p className="mb-2 text-[0.6rem] uppercase tracking-[0.22em] text-[var(--muted)] if-heading">
                  User Persona
                </p>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--surface-2)] text-2xl">
                      {idea.targetUsers.emoji}
                    </span>
                    <div>
                      <p className="if-heading text-sm font-semibold text-[var(--text)]">
                        {idea.targetUsers.type}
                      </p>
                      <p className="text-xs text-[var(--muted)]">{idea.personaLine}</p>
                    </div>
                  </div>
                  <div className="text-right text-xs text-[var(--muted)] if-code">
                    <p>🌐 Total addressable</p>
                    <p className="text-[var(--cyan)]">{idea.targetUsers.size} people</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)]/90 p-4">
                <p className="mb-2 text-[0.6rem] uppercase tracking-[0.22em] text-[var(--muted)] if-heading">
                  Momentum Graph
                </p>
                <div className="h-40">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={marketData}>
                      <defs>
                        <linearGradient id="viralGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#F59E0B" stopOpacity={0.9} />
                          <stop offset="100%" stopColor="#22D3EE" stopOpacity={0.05} />
                        </linearGradient>
                      </defs>
                      <XAxis
                        dataKey="label"
                        tickLine={false}
                        axisLine={false}
                        tick={{ fill: '#9CA3AF', fontSize: 10 }}
                      />
                      <YAxis
                        hide
                        domain={[0, 'dataMax + 20']}
                        tickLine={false}
                        axisLine={false}
                      />
                      <Tooltip
                        cursor={{ stroke: 'rgba(148,163,184,0.4)', strokeWidth: 1 }}
                        contentStyle={{
                          backgroundColor: '#020617',
                          borderRadius: 8,
                          border: '1px solid rgba(148,163,184,0.4)',
                          fontFamily: 'DM Mono, ui-monospace, monospace',
                          fontSize: 11,
                        }}
                        labelStyle={{ color: '#E5E7EB', marginBottom: 4 }}
                      />
                      <Area
                        type="monotone"
                        dataKey="value"
                        stroke="#F59E0B"
                        strokeWidth={2}
                        fill="url(#viralGradient)"
                        dot={{ r: 3, fill: '#F59E0B', strokeWidth: 0 }}
                        activeDot={{ r: 5, strokeWidth: 0 }}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)]/90 p-4">
                <p className="mb-2 text-[0.6rem] uppercase tracking-[0.22em] text-[var(--muted)] if-heading">
                  Competitive Moat
                </p>
                <ul className="space-y-1.5 text-xs text-[var(--text)]">
                  {idea.moat.map((m) => (
                    <li key={m} className="flex gap-2">
                      <span className="mt-0.5 text-[var(--cyan)]">▸</span>
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)]/90 p-4">
                <p className="mb-2 text-[0.6rem] uppercase tracking-[0.22em] text-[var(--muted)] if-heading">
                  Similar Companies
                </p>
                <div className="flex flex-wrap gap-2 text-xs">
                  {idea.similarCompanies.map((s) => (
                    <span
                      key={s}
                      className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface-2)]/80 px-3 py-1 text-[var(--muted)]"
                    >
                      🤝 {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.section>
      </AnimatePresence>
    </LayoutGroup>
  )
}

const PitchSection = () => {
  const { idea, pitch, typing, generatePitch, copyPitch } = useIdeaForge()

  if (!idea) return null

  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/95 p-4 shadow-dramatic sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={generatePitch}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--cyan)]/70 bg-[var(--surface-2)] px-4 py-3 text-sm font-bold uppercase tracking-[0.2em] text-[var(--cyan)] transition hover:bg-[var(--cyan)]/8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cyan)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] if-heading sm:w-auto"
        >
          🎤 Generate 30-Second Pitch
        </button>
        <div className="flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.18em] text-[var(--muted)] if-heading">
          <span className="rounded border border-[var(--border)] bg-[var(--surface-2)] px-2 py-1 if-code">
            ENTER
          </span>
          <span>to pitch</span>
        </div>
      </div>

      <AnimatePresence>
        {pitch && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
          >
            <div className="mb-2 flex items-center justify-between gap-3 text-[0.65rem] uppercase tracking-[0.18em] text-[var(--muted)] if-heading">
              <span className="if-code">{pitch.length} chars · ~30s</span>
              <button
                type="button"
                onClick={copyPitch}
                className="inline-flex items-center gap-1 rounded-md border border-[var(--green)]/60 bg-[var(--green)]/10 px-3 py-1 text-[var(--green)] if-code"
              >
                ⧉ Copy
              </button>
            </div>
            <div className="relative overflow-hidden rounded-xl border border-[var(--cyan)]/60 bg-black/90 p-4 if-terminal">
              <pre className="relative z-10 max-h-[260px] overflow-auto text-xs leading-relaxed text-[var(--cyan)] if-code">
                {typing}
              </pre>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

const HistoryStrip = () => {
  const { history, restoreIdea } = useIdeaForge()
  const reelRef = useRef(null)
  const [dragLimit, setDragLimit] = useState(0)

  useEffect(() => {
    const el = reelRef.current
    if (!el) return
    const overflow = Math.max(0, el.scrollWidth - el.clientWidth)
    setDragLimit(overflow)
  }, [history])

  if (!history.length) return null

  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/90 p-4 shadow-dramatic sm:p-5">
      <p className="mb-3 text-[0.6rem] uppercase tracking-[0.22em] text-[var(--muted)] if-heading">
        Idea tape
      </p>
      <motion.div
        ref={reelRef}
        drag="x"
        dragConstraints={{ left: -dragLimit, right: 0 }}
        className="flex cursor-grab gap-3 overflow-x-auto overflow-y-hidden active:cursor-grabbing"
      >
        {history.map((h) => (
          <motion.button
            key={h.id}
            type="button"
            onClick={() => restoreIdea(h)}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.97 }}
            className="min-w-[210px] rounded-xl border border-[var(--border)] bg-[var(--surface-2)]/85 px-4 py-3 text-left text-xs transition hover:border-[var(--cyan)]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cyan)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
          >
            <p className="if-heading text-sm font-semibold text-[var(--amber)]">
              {h.name}
            </p>
            <p className="mt-1 line-clamp-2 text-[0.75rem] text-[var(--muted)]">
              {h.tagline}
            </p>
          </motion.button>
        ))}
      </motion.div>
    </section>
  )
}

const ShareBar = () => {
  const { idea, exportCardAsImage, shareIdea } = useIdeaForge()

  if (!idea) return null

  return (
    <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/90 px-4 py-3 text-xs if-code">
      <div className="flex flex-wrap items-center gap-2 text-[var(--muted)]">
        <span className="rounded border border-[var(--border)] bg-[var(--surface-2)] px-2 py-1">
          X
        </span>
        <span className="if-heading uppercase tracking-[0.18em]">
          export as image
        </span>
        <span className="hidden text-[var(--muted)] sm:inline">
          — drop this into your deck without touching Keynote.
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={exportCardAsImage}
          className="inline-flex items-center gap-1 rounded-md border border-[var(--amber)]/70 bg-[var(--surface-2)] px-3 py-1 text-[var(--amber)]"
        >
          ⬇ PNG
        </button>
        <button
          type="button"
          onClick={shareIdea}
          className="inline-flex items-center gap-1 rounded-md border border-[var(--cyan)]/70 bg-[var(--surface-2)] px-3 py-1 text-[var(--cyan)]"
        >
          ↗ Share
        </button>
      </div>
    </section>
  )
}

const CyberCursor = () => {
  const { cursor, cursorHovering } = useIdeaForge()

  return (
    <motion.div
      className={`if-cursor ${cursorHovering ? 'if-cursor-hover' : ''}`}
      style={{ left: cursor.x, top: cursor.y }}
      transition={{ type: 'spring', stiffness: 450, damping: 35, mass: 0.6 }}
    >
      <div className="if-cursor-dot" />
    </motion.div>
  )
}

function App() {
  const [state, dispatch] = useReducer(reducer, initialState)
  const [pitch, setPitch] = useState('')
  const [typing, setTyping] = useState('')
  const [typingIndex, setTypingIndex] = useState(0)
  const [cursor, setCursor] = useState({ x: 0, y: 0 })
  const [cursorHovering, setCursorHovering] = useState(false)
  const cardRef = useRef(null)
  const typingRef = useRef(null)

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEYS.STATE)
      if (raw) {
        const parsed = JSON.parse(raw)
        dispatch({ type: 'HYDRATE', payload: parsed })
      }
    } catch {
      // ignore
    }
  }, [])

  useEffect(() => {
    const snapshot = {
      idea: state.idea,
      history: state.history,
      ideaNumber: state.ideaNumber,
      filters: state.filters,
      totalGeneratedToday: state.totalGeneratedToday,
      dailyDate: state.dailyDate,
    }
    try {
      window.localStorage.setItem(STORAGE_KEYS.STATE, JSON.stringify(snapshot))
    } catch {
      // ignore
    }
  }, [state])

  const generateIdea = useCallback(() => {
    dispatch({ type: 'GENERATE_IDEA' })
  }, [])

  const setFilter = useCallback((key, value) => {
    dispatch({ type: 'SET_FILTER', key, value })
  }, [])

  const restoreIdea = useCallback((idea) => {
    dispatch({ type: 'RESTORE_IDEA', idea })
  }, [])

  const exportCardAsImage = useCallback(async () => {
    if (!cardRef.current) return
    const canvas = await html2canvas(cardRef.current, {
      backgroundColor: '#020617',
      scale: window.devicePixelRatio || 2,
    })
    const link = document.createElement('a')
    link.download = `ideaforge-${Date.now()}.png`
    link.href = canvas.toDataURL('image/png')
    link.click()
  }, [])

  const shareIdea = useCallback(async () => {
    if (!state.idea) return
    const shareText = `${state.idea.name} — ${state.idea.tagline.replace(/(^"|"$)/g, '')}\n\nMarket: ${
      state.idea.marketSize
    }\nRevenue: ${state.idea.revenueModel}\nBuilt with IdeaForge.`
    if (navigator.share) {
      try {
        await navigator.share({
          title: state.idea.name,
          text: shareText,
        })
      } catch {
        // ignore cancel
      }
    } else {
      try {
        await navigator.clipboard.writeText(shareText)
      } catch {
        // ignore
      }
    }
  }, [state.idea])

  const beginTyping = useCallback(
    (script) => {
      setPitch(script)
      setTyping('')
      setTypingIndex(0)
      if (typingRef.current) {
        clearInterval(typingRef.current)
      }
      typingRef.current = setInterval(() => {
        setTypingIndex((prev) => {
          if (prev >= script.length) {
            clearInterval(typingRef.current)
            return prev
          }
          setTyping(script.slice(0, prev + 1))
          return prev + 1
        })
      }, 15)
    },
    [setPitch, setTyping, setTypingIndex],
  )

  const generatePitch = useCallback(() => {
    if (!state.idea) return
    const script = buildPitch(state.idea)
    beginTyping(script)
  }, [state.idea, beginTyping])

  const copyPitch = useCallback(async () => {
    if (!pitch) return
    try {
      await navigator.clipboard.writeText(pitch)
    } catch {
      // ignore
    }
  }, [pitch])

  useEffect(() => {
    const onKeyDown = (event) => {
      const target = event.target
      const isEditable =
        target instanceof HTMLElement &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)

      if (isEditable) return

      if (event.code === 'Space') {
        event.preventDefault()
        generateIdea()
      } else if (event.code === 'Enter') {
        event.preventDefault()
        generatePitch()
      } else if (event.key.toLowerCase() === 'x') {
        event.preventDefault()
        exportCardAsImage()
      } else if (event.key.toLowerCase() === 's') {
        event.preventDefault()
        shareIdea()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [generateIdea, generatePitch, exportCardAsImage, shareIdea])

  useEffect(() => {
    const move = (e) => {
      setCursor({ x: e.clientX, y: e.clientY })
    }
    const enter = (e) => {
      if (!(e.target instanceof HTMLElement)) return
      if (e.target.closest('button, a, select, [role="button"]')) {
        setCursorHovering(true)
      }
    }
    const leave = (e) => {
      if (!(e.target instanceof HTMLElement)) return
      if (e.target.closest('button, a, select, [role="button"]')) {
        setCursorHovering(false)
      }
    }

    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', enter)
    window.addEventListener('mouseout', leave)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', enter)
      window.removeEventListener('mouseout', leave)
    }
  }, [])

  const contextValue = useMemo(
    () => ({
      idea: state.idea,
      history: state.history,
      filters: state.filters,
      ideaNumber: state.ideaNumber,
      totalGeneratedToday: state.totalGeneratedToday,
      setFilter,
      generateIdea,
      restoreIdea,
      generatePitch,
      pitch,
      typing,
      copyPitch,
      exportCardAsImage,
      shareIdea,
      cardRef,
      cursor,
      cursorHovering,
    }),
    [
      state.idea,
      state.history,
      state.filters,
      state.ideaNumber,
      state.totalGeneratedToday,
      setFilter,
      generateIdea,
      restoreIdea,
      generatePitch,
      pitch,
      typing,
      copyPitch,
      exportCardAsImage,
      shareIdea,
      cursor,
      cursorHovering,
    ],
  )

  return (
    <IdeaForgeContext.Provider value={contextValue}>
      <div className="if-ambient px-3 pb-10 pt-4 text-[var(--text)] sm:px-6 lg:px-10">
        <div className="if-noise" aria-hidden="true" />
        <CyberCursor />
        <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-5 lg:gap-6">
          <Header />
          <Hero />
          <ControlPanel />
          <IdeaOutput />
          <PitchSection />
          <ShareBar />
          <HistoryStrip />
        </main>
      </div>
    </IdeaForgeContext.Provider>
  )
}

export default App
