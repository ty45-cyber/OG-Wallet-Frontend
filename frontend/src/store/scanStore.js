import { create } from 'zustand'

const API_BASE = '/api/v1'

export const useScanStore = create((set, get) => ({
  // State
  scanResult: null,
  isScanning: false,
  scanError: null,
  history: [],
  historyLoading: false,
  walletAddress: '',

  // Actions
  setWalletAddress: (address) => set({ walletAddress: address }),

  submitScan: async (payload, walletAddress) => {
    set({ isScanning: true, scanError: null, scanResult: null })
    try {
      const res = await fetch(`${API_BASE}/scans`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          payload,
          wallet_address: walletAddress || undefined,
          chain_id: 16600,
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Scan failed')
      set({ scanResult: data, isScanning: false })
      return data
    } catch (err) {
      set({ scanError: err.message, isScanning: false })
      throw err
    }
  },

  submitFeedback: async (scanId, action) => {
    try {
      await fetch(`${API_BASE}/scans/feedback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scan_id: scanId, action }),
      })
    } catch (_) {}
  },

  fetchHistory: async (wallet) => {
    if (!wallet) return
    set({ historyLoading: true })
    try {
      const res = await fetch(`${API_BASE}/scans/history/${wallet}?limit=20`)
      const data = await res.json()
      if (res.ok) set({ history: data.scans || [] })
    } catch (_) {
    } finally {
      set({ historyLoading: false })
    }
  },

  checkThreat: async (address) => {
    try {
      const res = await fetch(`${API_BASE}/threats/check/${address}`)
      return await res.json()
    } catch (_) {
      return { flagged: false }
    }
  },

  clearResult: () => set({ scanResult: null, scanError: null }),
}))