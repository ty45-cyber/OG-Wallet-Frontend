import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import styles from './HomePage.module.css'

const STATS = [
  { value: '2.4B+', label: 'USD DRAINED ANNUALLY' },
  { value: '68%', label: 'USERS SIGN BLINDLY' },
  { value: '∞', label: 'SCAMS EVOLVING' },
]

export default function HomePage() {
  const navigate = useNavigate()

  return (
    <div className={styles.page}>
      <div className={styles.heroGrid}>

        {/* Left — Radar */}
        <motion.div
          className={styles.radarWrap}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <Radar />
        </motion.div>

        {/* Right — Copy */}
        <div className={styles.heroCopy}>
          <motion.div
            className={styles.eyebrow}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            OG MODULAR INFRASTRUCTURE // AI × WEB3
          </motion.div>

          <motion.h1
            className={styles.headline}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
          >
            YOU SIGN THINGS<br />
            <span className={styles.headlineAccent}>YOU DON'T UNDERSTAND.</span>
          </motion.h1>

          <motion.p
            className={styles.subhead}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55 }}
          >
            OG Guardian intercepts every transaction before you sign.
            AI decodes intent, flags threats, and tells you exactly
            what will happen to your wallet.
          </motion.p>

          <motion.div
            className={styles.ctaRow}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <button className={styles.ctaPrimary} onClick={() => navigate('/scan')}>
              SCAN A TRANSACTION
            </button>
            <button className={styles.ctaSecondary} onClick={() => navigate('/threats')}>
              VIEW THREAT DB
            </button>
          </motion.div>

          <motion.div
            className={styles.stats}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            {STATS.map((s, i) => (
              <div key={i} className={styles.stat}>
                <span className={styles.statValue}>{s.value}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Feature strip */}
      <motion.div
        className={styles.featureStrip}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1 }}
      >
        {FEATURES.map((f, i) => (
          <div key={i} className={styles.featureCard}>
            <span className={styles.featureIcon}>{f.icon}</span>
            <span className={styles.featureTitle}>{f.title}</span>
            <span className={styles.featureDesc}>{f.desc}</span>
          </div>
        ))}
      </motion.div>
    </div>
  )
}

const FEATURES = [
  { icon: '⬡', title: 'INTENT DECODING', desc: 'AI reads calldata and translates to plain English before you sign.' },
  { icon: '◈', title: 'THREAT DETECTION', desc: 'Cross-references against known drainers, phishing, and rug patterns.' },
  { icon: '◎', title: 'RISK SCORING', desc: 'Real-time 0–100 risk score with confidence calibration.' },
  { icon: '⬠', title: 'SIMULATION', desc: 'Predicts asset movements and permissions granted if signed.' },
]

function Radar() {
  return (
    <svg viewBox="0 0 300 300" className={styles.radarSvg}>
      {/* Rings */}
      {[120, 90, 60, 30].map((r, i) => (
        <circle key={i} cx="150" cy="150" r={r}
          fill="none" stroke="rgba(0,212,255,0.12)" strokeWidth="1" />
      ))}
      {/* Cross hairs */}
      <line x1="150" y1="30" x2="150" y2="270" stroke="rgba(0,212,255,0.08)" strokeWidth="1" />
      <line x1="30" y1="150" x2="270" y2="150" stroke="rgba(0,212,255,0.08)" strokeWidth="1" />
      {/* Sweep */}
      <g style={{ transformOrigin: '150px 150px', animation: 'radarSweep 4s linear infinite' }}>
        <defs>
          <radialGradient id="sweepGrad" cx="0" cy="0" r="1">
            <stop offset="0%" stopColor="rgba(0,212,255,0)" />
            <stop offset="100%" stopColor="rgba(0,212,255,0.35)" />
          </radialGradient>
        </defs>
        <path d="M150,150 L150,30 A120,120 0 0,1 270,150 Z"
          fill="url(#sweepGrad)" />
        <line x1="150" y1="150" x2="150" y2="30"
          stroke="var(--cyan)" strokeWidth="1.5"
          style={{ filter: 'drop-shadow(0 0 4px var(--cyan))' }} />
      </g>
      {/* Threat blips */}
      <circle cx="195" cy="105" r="3" fill="var(--red)"
        style={{ filter: 'drop-shadow(0 0 4px var(--red))', animation: 'blip 1.8s ease-in-out infinite' }} />
      <circle cx="120" cy="175" r="2" fill="var(--amber)"
        style={{ filter: 'drop-shadow(0 0 4px var(--amber))', animation: 'blip 2.4s ease-in-out 0.6s infinite' }} />
      <circle cx="168" cy="190" r="2.5" fill="var(--red)"
        style={{ filter: 'drop-shadow(0 0 4px var(--red))', animation: 'blip 1.5s ease-in-out 1.2s infinite' }} />
      {/* Center dot */}
      <circle cx="150" cy="150" r="4" fill="var(--cyan)"
        style={{ filter: 'drop-shadow(0 0 8px var(--cyan))' }} />
      <style>{`
        @keyframes radarSweep { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes blip { 0%,100% { opacity:1; r:3; } 50% { opacity:0.2; r:1; } }
      `}</style>
    </svg>
  )
}