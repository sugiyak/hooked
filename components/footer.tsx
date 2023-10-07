// components/footer.tsx
import React from 'react';
import Link from 'next/link';
import styles from '../styles/footer.module.scss';

const Footer: React.FC = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <nav className={styles.nav}>
          <ul className={styles.navList}>
            <li className={styles.navItem}><Link href="/"><span className={styles.link}>Home</span></Link></li>
            <li className={styles.navItem}><Link href="/about"><span className={styles.link}>About</span></Link></li>
            <li className={styles.navItem}><Link href="#"><span className={styles.link}>Contact</span></Link></li>
            <li className={styles.navItem}><Link href="#"><span className={styles.link}>Terms of Use</span></Link></li>
            <li className={styles.navItem}><Link href="#"><span className={styles.link}>Privacy Policy</span></Link></li>
            <li className={styles.navItem}><Link href="#"><span className={styles.link}>Cookie Policy</span></Link></li>
          </ul>
        </nav>
        <p className={styles.text}>
          &copy; {new Date().getFullYear()} Hooked Magazine. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
