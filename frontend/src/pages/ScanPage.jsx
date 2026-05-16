import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useScanStore } from '@/store/scanStore'
import ScanResult from '@/components/Scan/ScanResult'
import styles from './ScanPage.module.css'

const EXAMPLE_PAYLOADS = [
  { label: 'setApprovalForAll', value: '0xa22cb465000000000000000000000000deadbeefdeadbeefdeadbeefdeadbeefdeadbeef0000000000000000000000000000000000000000000000000000000000000001' },
  { label: 'approve (max)', value: '0x095ea7b3000000000000000000000000deadbeefdeadbeefdeadbeefdeadbeefdeadbeef00000000000000000000000000000000000000000000000000000000ffffffff' },
  { label: 'transfer', value: '0xa9059cbb000000000000000000000000abc123abc123abc123abc123abc123abc123abc10000000000000000000000000000000000000000000000000de0b6b3a7640000' },
]

export default function ScanPage() {
  const [payload, setPayload] = useState('')
  const [wallet, setWallet] = useState('')
  const { submitScan, isScanning, scanResult, scanError, clearResult } = useScanStore()

  const handleScan = async () => {
    if (!payload.trim()) return
    try {
      await submitScan(payload.trim(), wallet.trim())
    } catch (_) {}
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && e.metaKey) handleScan()
  }

  return (
    <div className={styles.page}>
      <AnimatePresence mode="wait">
        {!scanResult ? (
          <motion.div
            key="input"
            className={styles.inputPanel}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className={styles.panelHeader}>
              <div className={styles.headerLeft}>
                <span className={styles.panelTitle}>TRANSACTION SCANNER</span>
                <span className={styles.panelSub}>Paste calldata, raw payload, or describe the transaction</span>
              </div>
              <div className={styles.terminalDots}>
                <span /><span /><span />
              </div>
            </div>

            <div className={styles.walletRow}>
              <label className={styles.label}>WALLET ADDRESS <span>(optional)</span></label>
              <input
                className={styles.walletInput}
                type="text"
                placeholder="0x..."
                value={wallet}
                onChange={e => setWallet(e.target.value)}
                spellCheck={false}
              />
            </div>

            <div className={styles.textareaWrap}>
              <label className={styles.label}>
                TRANSACTION PAYLOAD
                <span className={styles.labelHint}>⌘ + ENTER to scan</span>
              </label>
              <textarea
                className={styles.textarea}
                placeholder={`Paste transaction calldata, wallet approval, smart contract interaction, or describe what you're signing...\n\nExample:\n0xa22cb465000000000000000000000000...`}
                value={payload}
                onChange={e => setPayload(e.target.value)}
                onKeyDown={handleKeyDown}
                rows={10}
                spellCheck={false}
              />
              <div className={styles.textareaFooter}>
                <span className={styles.charCount}>{payload.length} chars</span>
              </div>
            </div>

            <div className={styles.exampleRow}>
              <span className={styles.exampleLabel}>EXAMPLES:</span>
              {EXAMPLE_PAYLOADS.map((ex) => (
                <button
                  key={ex.label}
                  className={styles.exampleChip}
                  onClick={() => setPayload(ex.value)}
                >
                  {ex.label}
                </button>
              ))}
            </div>

            {scanError && (
              <motion.div
                className={styles.error}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                ⚠ {scanError}
              </motion.div>
            )}

            <button
              className={styles.scanBtn}
              onClick={handleScan}
              disabled={isScanning || !payload.trim()}
            >
              {isScanning ? <ScanningState /> : (
                <>
                  <span className={styles.scanBtnIcon}>◎</span>
                  ANALYZE TRANSACTION
                </>
              )}
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <ScanResult result={scanResult} onBack={clearResult} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function ScanningState() {
  return (
    <span className={styles.scanning}>
      <span className={styles.scanDot} />
      ANALYZING...
    </span>
  )
}