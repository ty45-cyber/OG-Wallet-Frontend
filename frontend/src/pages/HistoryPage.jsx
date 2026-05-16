import { useState } from 'react'
import { motion } from 'framer-motion'
import { useScanStore } from '@/store/scanStore'
import styles from './HistoryPage.module.css'

const RISK_COLORS = {
  safe: 'var(--green)', low: 'var(--cyan)',
  medium: 'var(--amber)', high: 'var(--red)', critical: 'var(--red)',
}

export default function HistoryPage() {
  const [inputWallet, setInputWallet] = useState('')
  const { fetchHistory, history, historyLoading, walletAddress, setWalletAddress } = useScanStore()

  const handleFetch = async () => {
    if (!inputWallet.trim()) return
    setWalletAddress(inputWallet.trim())
    await fetchHistory(inputWallet.trim())
  }

  return (
    <div className={styles.page}>
      <motion.div
        className={styles.header}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className={styles.title}>SCAN HISTORY</h1>
        <p className={styles.sub}>View all past transaction scans for a wallet address</p>
      </motion.div>

      <div className={styles.lookupRow}>
        <input
          className={styles.input}
          type="text"
          placeholder="Enter wallet address 0x..."
          value={inputWallet}
          onChange={e => setInputWallet(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleFetch()}
          spellCheck={false}
        />
        <button className={styles.lookupBtn} onClick={handleFetch} disabled={historyLoading}>
          {historyLoading ? 'LOADING...' : 'FETCH HISTORY'}
        </button>
      </div>

      {history.length > 0 && (
        <motion.div
          className={styles.tableWrap}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <div className={styles.tableHeader}>
            <span>SCAN ID</span>
            <span>TYPE</span>
            <span>RISK</span>
            <span>SCORE</span>
            <span>SUMMARY</span>
            <span>DATE</span>
          </div>
          {history.map((scan, i) => (
            <motion.div
              key={scan.id}
              className={styles.tableRow}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04 }}
            >
              <span className={styles.scanId}>{scan.id?.slice(0, 8)}...</span>
              <span className={styles.txType}>{scan.transaction_type?.toUpperCase()}</span>
              <span
                className={styles.riskBadge}
                style={{ color: RISK_COLORS[scan.risk_level] || 'var(--text-secondary)' }}
              >
                {scan.risk_level?.toUpperCase()}
              </span>
              <span
                className={styles.score}
                style={{ color: RISK_COLORS[scan.risk_level] || 'var(--text-secondary)' }}
              >
                {Math.round(scan.risk_score)}
              </span>
              <span className={styles.summaryCell}>{scan.ai_summary || '—'}</span>
              <span className={styles.date}>
                {scan.created_at ? new Date(scan.created_at).toLocaleDateString() : '—'}
              </span>
            </motion.div>
          ))}
        </motion.div>
      )}

      {walletAddress && history.length === 0 && !historyLoading && (
        <div className={styles.empty}>NO SCAN HISTORY FOR THIS WALLET</div>
      )}
    </div>
  )
}