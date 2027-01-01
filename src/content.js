/**
 * All copy for the template. ApexFlow, its people, figures and research are
 * FICTIONAL sample content; the charts and telemetry are simulated.
 */

export const FIRM = {
  name: 'ApexFlow',
  legalName: 'ApexFlow Technologies',
  tagline: 'Redefining Market Momentum',
  email: 'contact@example.com',
  careersEmail: 'careers@example.com',
  notice:
    'ApexFlow is a fictional company used to demonstrate this website template. All people, figures, market data and research shown are illustrative or simulated. Nothing on this site is investment advice or an offer of any financial service.',
}

export const NAV = [
  { label: 'Algorithms', href: '#algorithms' },
  { label: 'Markets', href: '#markets' },
  { label: 'Infrastructure', href: '#infrastructure' },
  { label: 'Research', href: '#research' },
  { label: 'Team', href: '#team' },
  { label: 'Contact', href: '#contact' },
]

export const VALUE_PROPS = [
  {
    title: 'Algorithms',
    desc: 'Neural-net driven predictive modelling for pre-emptive market positioning.',
  },
  { title: 'Latency', desc: 'Ultra-low-latency infrastructure that executes before the curve moves.' },
  { title: 'Scale', desc: 'Co-located servers at major global exchanges for instant arbitrage.' },
  { title: 'Insight', desc: 'Deep-learning analytics for real-time signal generation.' },
]

export const HARDWARE_STATS = [
  { label: 'Clock cycle', value: '3.4 GHz' },
  { label: 'L3 cache hit', value: '99.8%' },
  { label: 'FPGA gates', value: '8.4M' },
  { label: 'Network hop', value: '1 Switch' },
]

export const KERNEL_LOG_LINES = [
  '[eth0] Link up at 100Gbps, full duplex',
  '[pci] Found FPGA accelerator at 0000:41:00.0',
  '[sys] Thread affinity bound to core 0-31',
  '[mem] Allocating 64GB hugepages for ring buffer',
  '[algo] Loaded model weights: alpha_v7.3.bin',
  '[exec] Connecting to NY4 matching engine...',
  '[exec] TCP_NODELAY set on socket 4',
  '[poll] Entering busy-wait loop...',
]

export const RESEARCH = [
  {
    title: 'Stochastic Volatility Modelling in Millisecond Regimes',
    author: 'Dr. Elena Rostova',
    formula: 'dSₜ = μ Sₜ dt + √vₜ Sₜ dWₜˢ',
    spoken: 'd S t equals mu S t d t plus root v t S t d W t',
  },
  {
    title: 'Optimising FPGA Execution Paths via Kernel Bypass',
    author: 'Marcus Vance',
    formula: 'O(1) → Latency_hw ≈ 14 ns',
    spoken: 'Order one, hardware latency approximately 14 nanoseconds',
  },
  {
    title: 'Deep Reinforcement Learning for Order-Book Imbalance',
    author: 'Sarah Chen',
    formula: 'Q*(s, a) = maxπ 𝔼[Rₜ | sₜ = s, aₜ = a]',
    spoken: 'Q star of s a equals the max over pi of the expected return given state s and action a',
  },
]

export const TEAM = [
  { name: 'Elena Rostova', role: 'Chief Quant Architect', image: '/media/team-1.webp' },
  { name: 'Marcus Vance', role: 'Head of Infrastructure', image: '/media/team-2.webp' },
  { name: 'Sarah Chen', role: 'Security Systems Lead', image: '/media/team-3.webp' },
]
