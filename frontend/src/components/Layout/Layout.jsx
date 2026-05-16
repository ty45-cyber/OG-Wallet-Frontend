import { useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import styles from './Layout.module.css'

export default function Layout({ children }) {
  const { pathname } = useLocation()

  return (
    <div className={styles.root}>
      <Navbar currentPath={pathname} />
      <main className={styles.main}>{children}</main>
      <footer className={styles.footer}>
        <span className={styles.footerText}>
          OG_GUARDIAN // TRANSACTION FIREWALL v1.0 // BUILT ON OG MODULAR INFRASTRUCTURE
        </span>
      </footer>
    </div>
  )
}