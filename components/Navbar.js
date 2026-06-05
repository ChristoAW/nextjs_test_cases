import Link from 'next/link';
import { useRouter } from 'next/router';
import styles from '@/styles/Layout.module.css';

export default function Navbar() {
  const router = useRouter();

  const isActive = (path) => router.pathname === path ? styles.activeLink : '';

  return (
    <header className={styles.header}>
      <div className={styles.navContainer}>
        <Link href="/" className={styles.logo}>
          NextJS FE <span>Test Case</span>
        </Link>
        <nav className={styles.navLinks}>
          <Link href="/" className={isActive('/')}>Users (SSR)</Link>
          <Link href="/articles" className={isActive('/articles')}>Articles (SSG)</Link>
          <Link href="/register" className={isActive('/register')}>Register (State)</Link>
          <Link href="/gallery" className={isActive('/gallery')}>Gallery (Image)</Link>
          <Link href="/api/products" target="_blank">API Endpoint (JSON)</Link>
        </nav>
      </div>
    </header>
  );
}