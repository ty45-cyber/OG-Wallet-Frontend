import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import styles from './Navbar.module.css'

const NAV_LINKS = [
  { path: '/scan', label: 'SCAN TX' },
  { path: '/history', label: 'HISTORY' },
  { path: '/threats', label: 'THREAT DB' },
]

export default function Navbar({ currentPath }) {
  return (
    <nav className={styles.nav}>
      <Link to="/" className={styles.logo}>
        <span className={styles.logoIcon}>⬡</span>
        <span className={styles.logoText}>OG_GUARDIAN</span>
        <span className={styles.logoBadge}>FIREWALL</span>
      </Link>

      <div className={styles.links}>
        {NAV_LINKS.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`${styles.link} ${currentPath === link.path ? styles.active : ''}`}
          >
            {link.label}
            {currentPath === link.path && (
              <motion.div
                className={styles.activeLine}
                layoutId="activeNav"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
          </Link>
        ))}
      </div>

      <div className={styles.status}>
        <span className={styles.statusDot} />
        <span className={styles.statusText}>OG CHAIN LIVE</span>
      </div>
    </nav>
  )
}