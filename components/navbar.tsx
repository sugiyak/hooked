import Link from 'next/link';
import styles from '@/styles/navbar.module.scss';

function Navbar(): JSX.Element {
  return (
    <nav className={styles.navbar}>
      <ul className={styles.navList}>
        <li className={styles.navItem}>
          <Link href="/">
            Home
          </Link>
        </li>
        <li className={styles.navItem}>
          <Link href="/stories">
            Stories
          </Link>
        </li>
        <li className={styles.navItem}>
          <Link href="/services">
            Archive
          </Link>
        </li>
        <li className={styles.navItem}>
          <Link href="/contact">
            About
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;