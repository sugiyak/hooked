import styles from '@/styles/navbar2.module.scss';
import Link from 'next/link';
import { useEffect, useRef, useState } from "react";

const Navbar2 = () => {
  const lastScrollTop = useRef(0);

  const [isNavbarVisible, setIsNavbarVisible] = useState(true);

  useEffect(() => {
    window.addEventListener(
      "scroll",
      () => {
        var { pageYOffset } = window;
        if (pageYOffset > lastScrollTop.current) {
          // downward scroll
          setIsNavbarVisible(false);
        } else if (pageYOffset < lastScrollTop.current) {
          // upward scroll
          setIsNavbarVisible(true);
        } // else was horizontal scroll
        lastScrollTop.current = pageYOffset <= 0 ? 0 : pageYOffset;
      },
      { passive: true }
    );
  }, []);

  return (
      <nav className={isNavbarVisible ? styles.visible : ""}>
        <div className={styles.navItems}>
          <Link href="#">Portfolio</Link>
          <Link href="#">Skills</Link>
          <Link href="#">About</Link>
        </div>
      </nav>
  );
};

export default Navbar2;