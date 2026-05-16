import { Routes, Route } from 'react-router-dom'
import Layout from '@/components/Layout/Layout'
import HomePage from '@/pages/HomePage'
import ScanPage from '@/pages/ScanPage'
import HistoryPage from '@/pages/HistoryPage'
import ThreatPage from '@/pages/ThreatPage'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/scan" element={<ScanPage />} />
        <Route path="/history" element={<HistoryPage />} />
        <Route path="/threats" element={<ThreatPage />} />
      </Routes>
    </Layout>
  )
}