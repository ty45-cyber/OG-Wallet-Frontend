import { useState } from 'react'
import { motion } from 'framer-motion'
import { useScanStore } from '@/store/scanStore'
import styles from './ScanResult.module.css'

const RISK_CONFIG = {
  safe:     { color: 'var(--green)',  label: 'SAFE',     bg: 'var(--green-glow)',  border: 'var(--green-dim)' },
  low:      { color: 'var(--cyan)',   label: 'LOW',      bg: 'var(--cyan-glow)',   border: 'var(--cyan-dim)'  },
  medium:   { color: 'var(--amber)',  label: 'MEDIUM',   bg: 'var(--amber-glow)',  border: 'var(--amber-dim)' },
  high:     { color: 'var(--red)',    label: 'HIGH',     bg: 'var(--red-glow)',    border: 'var(--red-dim)'   },
  critical: { color: 'var(--red)',    label: 'CRITICAL', bg: 'var(--red-glow)',    border: 'var(--red-dim)'   },
}

const ACTION_CONFIG = {
  SIGN:   { color: 'var(--green)',  icon: '✓' },
  REJECT: { color: 'var(--red)',    icon: '✕' },
  REVIEW: { color: 'var(--amber)',  icon: '⚠' },
}

export default function ScanResult({ result, onBack }) {
  const { submitFeedback } = useScanStore()
  const [feedbackSent, setFeedbackSent] = useState(null)

  const risk = RISK_CONFIG[result.risk_level] || RISK_CONFIG.medium
  const action = ACTION_CONFIG[result.recommended_action] || ACTION_CONFIG.REVIEW

  const handleFeedback = async (choice) => {
    setFeedbackSent(choice)
    await submitFeedback(result.scan_id, choice)
  }

  return (
    <div className={styles.root}>
      {/* Header bar */}
      <motion.div
        className={styles.header}
        style={{ borderColor: risk.border, background: risk.bg }}
        initial={{ opacity: 0, scaleX: 0 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      >
        <div className={styles.headerLeft}>
          <span className={styles.riskBadge} style={{ color: risk.color, borderColor: risk.border }}>
            {risk.label} RISK
          </span>
          <span className={styles.txType}>
            {result.transaction_type?.replace(/_/g, ' ').toUpperCase()}
          </span>
        </div>
        <div className={styles.scoreWrap}>
          <span className={styles.scoreLabel}>RISK SCORE</span>
          <span className={styles.scoreValue} style={{ color: risk.color }}>
            {Math.round(result.risk_score)}
          </span>
        </div>
      </motion.div>

      {/* Known threat alert */}
      {result.known_threat && (
        <motion.div
          className={styles.threatAlert}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          transition={{ delay: 0.2 }}
        >
          ⬡ CONTRACT IN THREAT DATABASE — CATEGORY: {result.threat_category?.toUpperCase()}
        </motion.div>
      )}

      {/* Summary */}
      <motion.div
        className={styles.section}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
      >
        <span className={styles.sectionLabel}>WHAT THIS DOES</span>
        <p className={styles.summary}>{result.summary}</p>
      </motion.div>

      {/* Explanation */}
      <motion.div
        className={styles.section}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
      >
        <span className={styles.sectionLabel}>DETAILED ANALYSIS</span>
        <p className={styles.explanation}>{result.explanation}</p>
      </motion.div>

      {/* Red flags */}
      {result.red_flags?.length > 0 && (
        <motion.div
          className={styles.section}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          <span className={styles.sectionLabel}>RED FLAGS</span>
          <ul className={styles.flagList}>
            {result.red_flags.map((flag, i) => (
              <li key={i} className={styles.flag}>
                <span className={styles.flagIcon}>▸</span>
                {flag}
              </li>
            ))}
          </ul>
        </motion.div>
      )}

      {/* Simulation */}
      <motion.div
        className={styles.simGrid}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
      >
        <div className={styles.simCard}>
          <span className={styles.sectionLabel}>ASSETS LEAVING WALLET</span>
          {result.simulation?.assets_leaving_wallet?.length > 0 ? (
            <ul className={styles.simList}>
              {result.simulation.assets_leaving_wallet.map((a, i) => (
                <li key={i} className={styles.simItem} style={{ color: 'var(--red)' }}>↗ {a}</li>
              ))}
            </ul>
          ) : <span className={styles.simNone}>NONE DETECTED</span>}
        </div>

        <div className={styles.simCard}>
          <span className={styles.sectionLabel}>PERMISSIONS GRANTED</span>
          {result.simulation?.permissions_granted?.length > 0 ? (
            <ul className={styles.simList}>
              {result.simulation.permissions_granted.map((p, i) => (
                <li key={i} className={styles.simItem} style={{ color: 'var(--amber)' }}>⬡ {p}</li>
              ))}
            </ul>
          ) : <span className={styles.simNone}>NONE DETECTED</span>}
        </div>
      </motion.div>

      {/* Confidence meter */}
      <motion.div
        className={styles.confidenceRow}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.55 }}
      >
        <span className={styles.sectionLabel}>AI CONFIDENCE</span>
        <div className={styles.meterBar}>
          <motion.div
            className={styles.meterFill}
            initial={{ width: 0 }}
            animate={{ width: `${result.confidence * 100}%` }}
            transition={{ delay: 0.6, duration: 0.8, ease: 'easeOut' }}
            style={{ background: `linear-gradient(90deg, var(--cyan-deep), var(--cyan))` }}
          />
        </div>
        <span className={styles.meterLabel}>{Math.round(result.confidence * 100)}%</span>
      </motion.div>

      {/* Recommended action */}
      <motion.div
        className={styles.actionBar}
        style={{ borderColor: action.color }}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65 }}
      >
        <div className={styles.actionLeft}>
          <span className={styles.actionIcon} style={{ color: action.color }}>{action.icon}</span>
          <div>
            <span className={styles.actionLabel}>RECOMMENDED ACTION</span>
            <span className={styles.actionValue} style={{ color: action.color }}>
              {result.recommended_action}
            </span>
          </div>
        </div>

        {!feedbackSent ? (
          <div className={styles.feedbackRow}>
            <span className={styles.feedbackPrompt}>DID YOU SIGN IT?</span>
            <button
              className={styles.feedbackBtn}
              style={{ '--btn-color': 'var(--green)' }}
              onClick={() => handleFeedback('confirmed')}
            >SIGNED</button>
            <button
              className={styles.feedbackBtn}
              style={{ '--btn-color': 'var(--red)' }}
              onClick={() => handleFeedback('rejected')}
            >REJECTED</button>
          </div>
        ) : (
          <span className={styles.feedbackDone}>
            ✓ Feedback recorded
          </span>
        )}
      </motion.div>

      {/* Scan ID + back */}
      <div className={styles.footer}>
        <span className={styles.scanId}>SCAN_ID: {result.scan_id}</span>
        <button className={styles.backBtn} onClick={onBack}>← NEW SCAN</button>
      </div>
    </div>
  )
}