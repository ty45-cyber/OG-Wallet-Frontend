import { useState } from 'react'
import { motion } from 'framer-motion'
import { useScanStore } from '@/store/scanStore'
import styles from './ThreatPage.module.css'

const THREAT_CATEGORIES = [
  'drainer', 'phishing', 'rug_pull', 'honeypot',
  'fake_airdrop', 'malicious_approval', 'governance_exploit', 'other',
]

export default function ThreatPage() {
  const { checkThreat } = useScanStore()
  const [checkAddress, setCheckAddress] = useState('')
  const [checkResult, setCheckResult] = useState(null)
  const [checking, setChecking] = useState(false)
  const [reportForm, setReportForm] = useState({ contract_address: '', category: 'drainer', description: '', reporter_wallet: '' })
  const [reportStatus, setReportStatus] = useState(null)

  const handleCheck = async () => {
    if (!checkAddress.trim()) return
    setChecking(true)
    setCheckResult(null)
    const result = await checkThreat(checkAddress.trim())
    setCheckResult(result)
    setChecking(false)
  }

  const handleReport = async () => {
    try {
      const res = await fetch('/api/v1/threats/report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...reportForm, chain_id: 16600 }),
      })
      const data = await res.json()
      if (res.ok) {
        setReportStatus({ success: true, message: data.message })
        setReportForm({ contract_address: '', category: 'drainer', description: '', reporter_wallet: '' })
      } else {
        setReportStatus({ success: false, message: data.error })
      }
    } catch (_) {
      setReportStatus({ success: false, message: 'Request failed' })
    }
  }

  return (
    <div className={styles.page}>
      <motion.div
        className={styles.header}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className={styles.title}>THREAT DATABASE</h1>
        <p className={styles.sub}>Check and report malicious contracts on OG Chain</p>
      </motion.div>

      <div className={styles.grid}>
        {/* Check panel */}
        <motion.div
          className={styles.panel}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <span className={styles.panelTitle}>CHECK CONTRACT</span>
          <input
            className={styles.input}
            type="text"
            placeholder="Contract address 0x..."
            value={checkAddress}
            onChange={e => setCheckAddress(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleCheck()}
            spellCheck={false}
          />
          <button className={styles.checkBtn} onClick={handleCheck} disabled={checking}>
            {checking ? 'CHECKING...' : 'CHECK ADDRESS'}
          </button>

          {checkResult && (
            <motion.div
              className={styles.checkResult}
              style={{ borderColor: checkResult.flagged ? 'var(--red-dim)' : 'var(--green-dim)' }}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {checkResult.flagged ? (
                <>
                  <span className={styles.flaggedBadge}>⚠ FLAGGED THREAT</span>
                  <div className={styles.checkMeta}>
                    <span>Category: <b>{checkResult.category?.toUpperCase()}</b></span>
                    {checkResult.victim_count && <span>Victims: <b>{checkResult.victim_count}</b></span>}
                    {checkResult.description && <p className={styles.checkDesc}>{checkResult.description}</p>}
                  </div>
                </>
              ) : (
                <span className={styles.cleanBadge}>✓ NOT IN THREAT DATABASE</span>
              )}
            </motion.div>
          )}
        </motion.div>

        {/* Report panel */}
        <motion.div
          className={styles.panel}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <span className={styles.panelTitle}>REPORT THREAT</span>
          <div className={styles.field}>
            <label className={styles.fieldLabel}>CONTRACT ADDRESS *</label>
            <input
              className={styles.input}
              type="text"
              placeholder="0x..."
              value={reportForm.contract_address}
              onChange={e => setReportForm(p => ({ ...p, contract_address: e.target.value }))}
              spellCheck={false}
            />
          </div>
          <div className={styles.field}>
            <label className={styles.fieldLabel}>CATEGORY *</label>
            <select
              className={styles.select}
              value={reportForm.category}
              onChange={e => setReportForm(p => ({ ...p, category: e.target.value }))}
            >
              {THREAT_CATEGORIES.map(c => (
                <option key={c} value={c}>{c.replace(/_/g, ' ').toUpperCase()}</option>
              ))}
            </select>
          </div>
          <div className={styles.field}>
            <label className={styles.fieldLabel}>DESCRIPTION</label>
            <textarea
              className={styles.textarea}
              rows={3}
              placeholder="Describe the malicious behavior..."
              value={reportForm.description}
              onChange={e => setReportForm(p => ({ ...p, description: e.target.value }))}
            />
          </div>
          <div className={styles.field}>
            <label className={styles.fieldLabel}>YOUR WALLET (optional)</label>
            <input
              className={styles.input}
              type="text"
              placeholder="0x..."
              value={reportForm.reporter_wallet}
              onChange={e => setReportForm(p => ({ ...p, reporter_wallet: e.target.value }))}
              spellCheck={false}
            />
          </div>

          {reportStatus && (
            <div
              className={styles.reportStatus}
              style={{ borderColor: reportStatus.success ? 'var(--green-dim)' : 'var(--red-dim)',
                       color: reportStatus.success ? 'var(--green)' : 'var(--red)' }}
            >
              {reportStatus.message}
            </div>
          )}

          <button className={styles.reportBtn} onClick={handleReport}>
            SUBMIT THREAT REPORT
          </button>
        </motion.div>
      </div>
    </div>
  )
}