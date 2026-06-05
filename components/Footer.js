import styles from '@/styles/Layout.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>© 2026 — Prepared by <strong>Christophorus Augusta Wangsa</strong></p>
      <p className={styles.subText}>Submitted for the Frontend Developer Technical Assessment</p>
    </footer>
  );
}