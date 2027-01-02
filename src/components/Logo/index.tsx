import Link from 'next/link';
import styles from './index.module.css';

export function Logo() {
  return (
    <Link href="/" className={styles.root} aria-label="Home">
      M
    </Link>
  );
}
